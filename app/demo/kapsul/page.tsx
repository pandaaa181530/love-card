import CapsuleApp from '@/components/capsule-app';
import { cloneDefaultCards, type CapsuleOrder } from '@/components/capsule/model';

export const metadata = { title: 'Coba Kapsul Demo | Kapsul.id' };

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string }>;
}) {
  const { theme } = await searchParams;
  const selectedTheme = theme === 'sahabat' ? 'sahabat' : 'pasangan';
  const capsule: CapsuleOrder = {
    id: 'demo',
    slug: 'demo',
    theme: selectedTheme,
    recipientName: 'Kamu',
    senderName: selectedTheme === 'sahabat' ? 'Sahabatmu' : 'Orang Tersayang',
    pin: '1234',
    waNumber: '',
    songTitle: 'Bergema Sampai Selamanya',
    audioUrl: '/audio/bergema-sampai-selamanya.mp3',
    cards: cloneDefaultCards(selectedTheme),
    payment: { verified: false, payerName: '', amount: '', receiptUrl: '' },
    status: 'published',
  };
  capsule.cards.special = {
    ...capsule.cards.special,
    unlockAt: new Date(Date.now() + 86400000).toISOString(),
    polaroidTemplate: selectedTheme === 'sahabat' ? 'rose-love' : 'warm-amber',
    polaroidPhotos: ['#FFE4E6', '#FEF3C7', '#E0E7FF'].map(
      (color, index) =>
        `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="624" height="380" viewBox="0 0 624 380"><rect width="624" height="380" fill="${color}"/><path d="M312 225 L250 167 A35 35 0 0 1 312 130 A35 35 0 0 1 374 167 Z" fill="#BE123C"/><text x="312" y="300" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#3F3F46">Contoh Kenangan #${index + 1}</text></svg>`)}`,
    ),
    polaroidCaption: 'Contoh strip kenangan kita',
    polaroidBackNote:
      'Ini contoh pesan rahasia. Kamu dapat menulis cerita dan mengunggah foto sendiri saat membuat kapsul.',
  };
  return <CapsuleApp key={selectedTheme} page="capsule" capsule={capsule} demo />;
}
