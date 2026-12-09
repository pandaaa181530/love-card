import { createHash } from 'node:crypto';
import { database } from '@/lib/server';
import { NextResponse } from 'next/server';
export async function POST(request: Request) {
  const { kind, size, type } = await request.json();
  const image = kind !== 'audio';
  if (
    !['receipt', 'audio', 'photo'].includes(kind) ||
    !(size > 0) ||
    size > (image ? 5 : 20) * 1024 * 1024 ||
    !(image ? ['image/png', 'image/jpeg'].includes(type) : type === 'audio/mpeg')
  )
    return NextResponse.json({ error: 'Format atau ukuran file tidak valid.' }, { status: 400 });
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!secret || !process.env.NEXT_PUBLIC_QRIS_IMAGE_URL)
    return NextResponse.json({ error: 'Upload belum dikonfigurasi.' }, { status: 503 });
  const ip =
    request.headers.get('x-vercel-forwarded-for') ||
    request.headers.get('x-forwarded-for') ||
    'local';
  const { data: allowed, error } = await database().rpc('allow_pin_attempt', {
    attempt_key: `upload:${ip}`,
  });
  if (error || !allowed)
    return NextResponse.json(
      { error: 'Upload dibatasi. Coba lagi beberapa saat.' },
      { status: 429 },
    );
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = `kapsul/${kind === 'receipt' ? 'receipts' : kind === 'photo' ? 'photos' : 'audio'}`;
  const signature = createHash('sha1')
    .update(`folder=${folder}&timestamp=${timestamp}&type=authenticated${secret}`)
    .digest('hex');
  return NextResponse.json({
    cloud: process.env.CLOUDINARY_CLOUD_NAME,
    resource: image ? 'image' : 'video',
    fields: {
      api_key: process.env.CLOUDINARY_API_KEY,
      timestamp: String(timestamp),
      folder,
      type: 'authenticated',
      signature,
    },
  });
}
