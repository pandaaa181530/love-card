import { notFound } from 'next/navigation';
import CapsuleApp from '@/components/capsule-app';
import { database } from '@/lib/server';
export const dynamic = 'force-dynamic';
export default async function CapsulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data, error } = await database()
    .from('orders')
    .select('id,slug,theme,recipient_name,sender_name')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  if (error) throw new Error('Kapsul belum dapat dimuat.');
  if (!data) notFound();
  return (
    <CapsuleApp
      page="capsule"
      capsule={{
        id: data.id,
        slug: data.slug,
        theme: data.theme,
        recipientName: data.recipient_name,
        senderName: data.sender_name,
        pin: '',
        waNumber: '',
        songTitle: '',
        cards: {} as any,
        payment: { verified: true, payerName: '', amount: '', receiptUrl: '' },
        status: 'published',
      }}
    />
  );
}
