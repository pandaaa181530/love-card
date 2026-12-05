import { NextResponse } from 'next/server';
import { database, requireAdmin } from '@/lib/server';
import { DEFAULT_PRICING, validPricing } from '@/lib/pricing';
export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'no-store' };
export async function GET() {
  try {
    const { data, error } = await database()
      .from('pricing_settings')
      .select('price,anchor_price')
      .eq('id', 1)
      .single();
    if (error || !validPricing({ price: data?.price, anchorPrice: data?.anchor_price }))
      throw new Error('Pricing unavailable');
    return NextResponse.json(
      { price: data.price, anchorPrice: data.anchor_price, configured: true },
      { headers },
    );
  } catch {
    return NextResponse.json({ ...DEFAULT_PRICING, configured: false }, { headers });
  }
}
export async function PATCH(request: Request) {
  try {
    await requireAdmin(request);
    const pricing = await request.json();
    if (!validPricing(pricing))
      return NextResponse.json(
        {
          error:
            'Harga harus Rupiah bulat positif. Harga acuan minimal sama dengan harga jual, atau kosong.',
        },
        { status: 400, headers },
      );
    const { data, error } = await database()
      .from('pricing_settings')
      .update({ price: pricing.price, anchor_price: pricing.anchorPrice })
      .eq('id', 1)
      .select('price,anchor_price')
      .single();
    if (error) throw error;
    return NextResponse.json(
      { price: data.price, anchorPrice: data.anchor_price, configured: true },
      { headers },
    );
  } catch (error) {
    const unauthorized = error instanceof Error && error.message === 'Unauthorized';
    return NextResponse.json(
      {
        error: unauthorized
          ? 'Silakan login sebagai operator.'
          : 'Harga belum dapat disimpan. Periksa konfigurasi database.',
      },
      { status: unauthorized ? 401 : 503, headers },
    );
  }
}
