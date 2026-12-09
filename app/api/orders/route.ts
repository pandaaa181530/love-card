import { NextResponse } from 'next/server';
import { assetUrl, database, requireAdmin } from '@/lib/server';
import { verifiedAsset } from '@/lib/cloudinary';
import { formatIDR, validPricing } from '@/lib/pricing';
import { validAnniversary } from '@/lib/anniversary';

const keys = ['kangen', 'capek', 'lapar', 'malam', 'debat', 'special'];
function view(row: Record<string, any>, admin = false) {
  return {
    id: row.id,
    slug: row.slug,
    theme: row.theme,
    recipientName: row.recipient_name,
    senderName: row.sender_name,
    pin: admin ? row.pin : '',
    waNumber: row.wa_number,
    songTitle: row.song_title,
    audioUrl: row.audio_url ? assetUrl(row.audio_url) : '',
    cards: {
      ...row.cards,
      special: {
        ...row.cards.special,
        polaroidPhotos: row.cards.special.polaroidPhotos?.map((src: string) =>
          src ? assetUrl(src) : '',
        ),
      },
    },
    status: row.status,
    payment: {
      verified: row.payment_verified,
      payerName: admin ? row.payer_name : '',
      amount: formatIDR(row.payment_amount),
      amountIdr: row.payment_amount,
      receiptUrl: admin ? assetUrl(row.receipt_url) : '',
    },
  };
}

export async function GET(request: Request) {
  try {
    const slug = new URL(request.url).searchParams.get('slug');
    if (slug) {
      if (['order', 'orders', 'admin', 'api'].includes(slug))
        return NextResponse.json({ available: false });
      const { data, error } = await database().rpc('slug_available', {
        candidate: slug,
      });
      if (error) throw error;
      return NextResponse.json({ available: data });
    }
    await requireAdmin(request);
    const db = database();
    const { data, error } = await db
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    const summary = await db.from('operator_revenue_summary').select('*').single();
    if (error || summary.error) throw error || summary.error;
    return NextResponse.json({
      orders: data.map((row) => view(row, true)),
      summary: summary.data,
    });
  } catch (error) {
    return fail(error);
  }
}

export async function POST(request: Request) {
  try {
    const db = database();
    if (request.headers.get('content-type')?.includes('application/json')) {
      const { slug, pin } = await request.json();
      if (typeof slug !== 'string' || !/^\d{4}$/.test(pin))
        return NextResponse.json({ error: 'PIN tidak valid.' }, { status: 400 });
      // Rate limiting is persisted in SQL, shared across serverless instances.
      const ip =
        request.headers.get('x-vercel-forwarded-for') ||
        request.headers.get('x-forwarded-for') ||
        'local';
      const { data: allowed, error: limitError } = await db.rpc('allow_pin_attempt', {
        attempt_key: `${slug}:${ip}`,
      });
      if (limitError) throw limitError;
      if (!allowed)
        return NextResponse.json(
          { error: 'Terlalu banyak percobaan. Tunggu 10 menit.' },
          { status: 429 },
        );
      const { data, error } = await db
        .from('orders')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .eq('pin', pin)
        .maybeSingle();
      if (error) throw error;
      if (!data)
        return NextResponse.json(
          { error: 'PIN salah atau kapsul tidak tersedia.' },
          { status: 403 },
        );
      return NextResponse.json({ order: view(data) });
    }
    if (!process.env.NEXT_PUBLIC_QRIS_IMAGE_URL) throw new Error('Pembayaran belum tersedia.');
    const form = await request.formData();
    const payload = JSON.parse(String(form.get('order')));
    const receipt = JSON.parse(String(form.get('receipt')));
    const audio = form.get('audio') ? JSON.parse(String(form.get('audio'))) : null;
    const photos = form.get('photos') ? JSON.parse(String(form.get('photos'))) : [];
    const { data: setting, error: priceError } = await db
      .from('pricing_settings')
      .select('price,anchor_price')
      .eq('id', 1)
      .single();
    if (priceError || !validPricing({ price: setting?.price, anchorPrice: setting?.anchor_price }))
      throw new Error('Pricing unavailable');
    if (payload.quotedPrice !== setting.price)
      return NextResponse.json(
        { error: 'Harga telah berubah. Periksa nominal terbaru sebelum mengirim ulang.' },
        { status: 409 },
      );
    const validText = (value: unknown, max: number) =>
      typeof value === 'string' && value.trim().length > 0 && value.length <= max;
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(payload.slug) ||
      payload.slug.length > 64 ||
      ['order', 'orders', 'admin', 'api'].includes(payload.slug) ||
      !/^\d{4}$/.test(payload.pin) ||
      !/^628\d{7,12}$/.test(payload.waNumber) ||
      !['pasangan', 'sahabat'].includes(payload.theme) ||
      !validText(payload.recipientName, 80) ||
      !validText(payload.senderName, 80) ||
      !validText(payload.payerName, 120) ||
      !validText(payload.songTitle, 200) ||
      !Array.isArray(photos) ||
      photos.length > 3 ||
      !validAnniversary(payload.cards?.special || {}) ||
      !keys.every(
        (key) =>
          validText(payload.cards?.[key]?.tag, 100) &&
          validText(payload.cards?.[key]?.title, 200) &&
          validText(payload.cards?.[key]?.body, 10000),
      )
    )
      return NextResponse.json(
        {
          error: 'Periksa kembali identitas, PIN, nomor WhatsApp, dan enam kartu.',
        },
        { status: 400 },
      );
    const { data: available, error: slugError } = await db.rpc('slug_available', {
      candidate: payload.slug,
    });
    if (slugError) throw slugError;
    if (!available) return NextResponse.json({ error: 'URL sudah digunakan.' }, { status: 409 });
    const receiptUrl = await verifiedAsset(receipt, 'receipt');
    const audioUrl = audio ? await verifiedAsset(audio, 'audio') : '';
    const photoUrls = await Promise.all(
      photos.map((photo: unknown) => (photo ? verifiedAsset(photo, 'photo') : '')),
    );
    const cards = Object.fromEntries(
      keys.map((key) => {
        const card = payload.cards[key];
        return [
          key,
          {
            tag: card.tag,
            title: card.title,
            body: card.body,
            ...(key === 'special'
              ? {
                  unlockAt: card.unlockAt || undefined,
                  polaroidTemplate: card.polaroidTemplate,
                  polaroidCaption: card.polaroidCaption,
                  polaroidBackNote: card.polaroidBackNote,
                  polaroidPhotos: photoUrls,
                }
              : {}),
          },
        ];
      }),
    );
    const { data, error } = await db
      .from('orders')
      .insert({
        slug: payload.slug,
        theme: payload.theme,
        recipient_name: payload.recipientName,
        sender_name: payload.senderName,
        pin: payload.pin,
        wa_number: payload.waNumber,
        song_title: payload.songTitle,
        cards,
        payer_name: payload.payerName,
        receipt_url: receiptUrl,
        audio_url: audioUrl,
        payment_verified: false,
        status: 'pending',
        payment_amount: setting.price,
      })
      .select('order_code')
      .single();
    if (error) {
      if (error.code === '23505')
        return NextResponse.json({ error: 'URL sudah digunakan.' }, { status: 409 });
      throw error;
    }
    return NextResponse.json({ orderCode: data.order_code }, { status: 201 });
  } catch (error) {
    return fail(error);
  }
}

export async function PATCH(request: Request) {
  try {
    await requireAdmin(request);
    const { id, action } = await request.json();
    if (!['verify', 'publish'].includes(action))
      return NextResponse.json({ error: 'Aksi tidak valid.' }, { status: 400 });
    let query = database()
      .from('orders')
      .update(action === 'verify' ? { payment_verified: true } : { status: 'published' })
      .eq('id', id);
    if (action === 'publish') query = query.eq('payment_verified', true);
    const { data, error } = await query.select('*').single();
    if (error) throw error;
    return NextResponse.json({ order: view(data, true) });
  } catch (error) {
    return fail(error);
  }
}

function fail(error: unknown) {
  const message = error instanceof Error ? error.message : '';
  console.error('Order operation failed:', message);
  return NextResponse.json(
    {
      error:
        message === 'Unauthorized'
          ? 'Silakan login sebagai operator.'
          : 'Layanan belum tersedia atau operasi gagal. Periksa konfigurasi layanan.',
    },
    { status: message === 'Unauthorized' ? 401 : 503 },
  );
}
