import type { AnniversaryConfig } from '@/lib/anniversary';

export type FlowStep = 'form' | 'admin' | 'capsule';

export type ThemeMode = 'pasangan' | 'sahabat';

export type CardKey = 'kangen' | 'capek' | 'lapar' | 'malam' | 'debat' | 'special';

export type OrderStatus = 'pending' | 'published';

export type AdminOrderFilter = 'all' | 'unverified' | 'published';

export interface CardDetail extends AnniversaryConfig {
  tag: string;
  title: string;
  body: string;
}

export interface PaymentInfo {
  verified: boolean;
  payerName: string;
  amount: string;
  amountIdr?: number;
  receiptUrl: string;
}

export interface CapsuleOrder {
  id: string;
  slug: string;
  theme: ThemeMode;
  recipientName: string;
  senderName: string;
  pin: string;
  waNumber: string;
  songTitle: string;
  audioUrl?: string;
  cards: Record<CardKey, CardDetail>;
  payment: PaymentInfo;
  status: OrderStatus;
}

export const CARD_KEYS: CardKey[] = ['kangen', 'capek', 'lapar', 'malam', 'debat', 'special'];

export const CARD_LABELS: Record<CardKey, string> = {
  kangen: 'Kartu #1 • Lagi Kangen',
  capek: 'Kartu #2 • Recharge Energi',
  lapar: 'Kartu #3 • Traktiran',
  malam: 'Kartu #4 • Tengah Malam',
  debat: 'Kartu #5 • Beda Pendapat',
  special: 'Kartu #6 • Hari Spesial',
};

export const CARD_SHORT_TABS: Record<CardKey, string> = {
  kangen: '1. Kangen',
  capek: '2. Capek',
  lapar: '3. Lapar',
  malam: '4. Tengah Malam',
  debat: '5. Beda Pendapat',
  special: '6. Hari Spesial',
};

export const DEFAULT_CARDS: Record<CardKey, CardDetail> = {
  kangen: {
    tag: 'Lagi Kangen',
    title: 'Buka saat kamu lagi kangen',
    body: 'Hai sayang, kalau kamu lagi buka kapsul ini berarti rasa kangennya lagi numpuk ya? Dengerin lagu ini sebentar ya, kamu selalu jadi rumah favoritku.',
  },
  capek: {
    tag: 'Recharge Energi',
    title: 'Buka saat lagi capek kuliah / kerja',
    body: 'Semangat terus ya orang hebatku! Nggak apa-apa kalau hari ini terasa melelahkan—istirahat sebentar ya, aku selalu bangga sama kamu.',
  },
  lapar: {
    tag: 'Traktiran',
    title: 'Buka saat lagi bad mood atau lapar',
    body: 'Bad mood itu 80% obatnya makanan enak. Tulis makanan yang lagi kamu pengen di bawah terus klaim kuponnya ke WhatsApp-ku ya.',
  },
  malam: {
    tag: 'Tengah Malam',
    title: 'Buka saat overthinking tengah malam',
    body: 'Sudah malam, waktunya istirahat. Tulis semua pikiran berisik malam ini di bawah supaya bisa dilepas dan kamu tidur nyenyak.',
  },
  debat: {
    tag: 'Beda Pendapat',
    title: 'Buka saat kita habis beda pendapat',
    body: 'Aku jauh lebih sayang kamu daripada rasa ingin menang argumen. Yuk turunkan ego pelan-pelan, kita selalu di tim yang sama.',
  },
  special: {
    tag: 'Hari Spesial',
    title: 'Buka saat Anniversary / Hari Spesial',
    body: 'Selamat hari spesial kita! Terima kasih sudah bertahan, bertumbuh, dan tertawa bersama sejauh ini.',
  },
};

export function cloneDefaultCards(theme: ThemeMode = 'pasangan'): Record<CardKey, CardDetail> {
  const cards = structuredClone(DEFAULT_CARDS);
  if (theme === 'sahabat') {
    cards.kangen.body =
      'Hai sahabatku! Kangen ngobrol dan jajan bareng kamu. Walau lagi sibuk masing-masing, aku tetap ada kalau kamu butuh teman cerita.';
    cards.capek.body =
      'Kamu sudah berusaha keras hari ini. Istirahat sebentar, ya. Aku bangga sama kamu dan siap nemenin kalau kamu butuh dukungan.';
    cards.lapar.body =
      'Sepertinya kita butuh jajan bareng! Tulis makanan yang kamu mau, lalu kirim ajakan lewat kupon ini. Kapan-kapan kita cerita panjang lagi.';
    cards.malam.body =
      'Sudah malam, sahabatku. Kamu nggak harus menyelesaikan semua pikiran malam ini. Lepaskan sebentar dan kasih dirimu waktu istirahat.';
    cards.debat.body =
      'Beda pendapat nggak menghapus persahabatan kita. Aku mau dengar sudut pandangmu. Kalau kamu siap, yuk ngobrol baik-baik.';
    cards.special.title = 'Buka untuk merayakan persahabatan kita';
    cards.special.body =
      'Terima kasih sudah jadi sahabat yang selalu bisa diajak cerita dan tertawa. Semoga masih banyak hal seru yang bisa kita lakukan bersama!';
  }
  return cards;
}

export interface CapsulePageProps {
  demo?: boolean;
  page?: FlowStep;
  capsule?: CapsuleOrder;
  initialTheme?: ThemeMode;
}
