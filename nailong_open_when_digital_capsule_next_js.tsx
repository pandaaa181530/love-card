'use client';

import React, { useState, useEffect } from 'react';

/* ============================================================================
   0. CRISP INLINE VECTOR ICONS (REACT 18 COMPATIBLE)
   ============================================================================ */
type IconProps = { className?: string; style?: React.CSSProperties };

function IconBase({
  children,
  className = 'w-4 h-4',
  style,
}: IconProps & { children?: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const Sun = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </IconBase>
);

const Moon = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </IconBase>
);

const Mail = (props: IconProps) => (
  <IconBase {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </IconBase>
);

const Sparkles = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    <path d="M20 3v4M22 5h-4M4 17v2M5 18H3" />
  </IconBase>
);

const Heart = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </IconBase>
);

const Lock = (props: IconProps) => (
  <IconBase {...props}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </IconBase>
);

const Send = (props: IconProps) => (
  <IconBase {...props}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </IconBase>
);

const Ticket = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M13 5v2M13 17v2M13 11v2" />
  </IconBase>
);

const Music = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </IconBase>
);

const Zap = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  </IconBase>
);

const Gift = (props: IconProps) => (
  <IconBase {...props}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
  </IconBase>
);

const CheckCircle2 = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </IconBase>
);

const ArrowRight = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </IconBase>
);

const ArrowLeft = (props: IconProps) => (
  <IconBase {...props}>
    <path d="m12 19-7-7 7-7M19 12H5" />
  </IconBase>
);

const Search = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </IconBase>
);

const X = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </IconBase>
);

const Copy = (props: IconProps) => (
  <IconBase {...props}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </IconBase>
);

const Upload = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </IconBase>
);

const PenTool = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" />
    <path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" />
    <path d="m2.3 2.3 7.286 7.286" />
    <circle cx="11" cy="11" r="2" />
  </IconBase>
);

const CreditCard = (props: IconProps) => (
  <IconBase {...props}>
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </IconBase>
);

const Flame = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </IconBase>
);

const RotateCcw = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </IconBase>
);

const Star = (props: IconProps) => (
  <IconBase {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </IconBase>
);

const Clock = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </IconBase>
);

const Camera = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </IconBase>
);

const RefreshCw = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </IconBase>
);

const Download = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </IconBase>
);

const Calendar = (props: IconProps) => (
  <IconBase {...props}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </IconBase>
);

const ChevronLeft = (props: IconProps) => (
  <IconBase {...props}>
    <path d="m15 18-6-6 6-6" />
  </IconBase>
);

const ChevronRight = (props: IconProps) => (
  <IconBase {...props}>
    <path d="m9 18 6-6-6-6" />
  </IconBase>
);

/* ============================================================================
   1. TYPES & INTERFACES
   ============================================================================ */
type AppRoute = '/' | '/orders' | '/admin' | '/capsule';
type ThemeMode = 'pasangan' | 'sahabat';
type ColorScheme = 'light' | 'dark';
type CardKey = 'kangen' | 'capek' | 'lapar' | 'malam' | 'debat' | 'special';
type OrderStatus = 'pending' | 'published';
type AdminOrderFilter = 'all' | 'unverified' | 'published';
type PolaroidTemplateKey = 'rose-love' | 'warm-amber' | 'midnight-star' | 'minimal-cream';

interface CardItem {
  tag: string;
  title: string;
  body: string;
  unlockAt?: string;
  polaroidTemplate?: PolaroidTemplateKey;
  polaroidPhotos?: string[];
  polaroidImage?: string;
  polaroidCaption?: string;
  polaroidBackNote?: string;
}

interface CapsuleOrder {
  id: string;
  slug: string;
  theme: ThemeMode;
  recipientName: string;
  senderName: string;
  pin: string;
  waNumber: string;
  songTitle: string;
  cards: Record<CardKey, CardItem>;
  payment: {
    verified: boolean;
    payerName: string;
    amount: string;
    receiptUrl: string;
  };
  status: OrderStatus;
}

/* ============================================================================
   2. DEFAULT CARDS, RECEIPT GENERATOR & SEED ORDERS
   ============================================================================ */
const CARD_KEYS: CardKey[] = ['kangen', 'capek', 'lapar', 'malam', 'debat', 'special'];

const CARD_SHORT_TABS: Record<CardKey, string> = {
  kangen: '1. Kangen',
  capek: '2. Capek',
  lapar: '3. Lapar',
  malam: '4. Tengah Malam',
  debat: '5. Beda Pendapat',
  special: '6. Hari Spesial',
};

const CARD_EDITOR_TITLES: Record<CardKey, string> = {
  kangen: 'Kartu #1 • Lagi Kangen',
  capek: 'Kartu #2 • Recharge Energi',
  lapar: 'Kartu #3 • Traktiran',
  malam: 'Kartu #4 • Tengah Malam',
  debat: 'Kartu #5 • Beda Pendapat',
  special: 'Kartu #6 • Hari Spesial (Time-Locked + 3-Grid Polaroid)',
};

const DEFAULT_CARDS: Record<CardKey, CardItem> = {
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
    unlockAt: '',
    polaroidTemplate: 'rose-love',
    polaroidPhotos: ['', '', ''],
    polaroidCaption: 'Kenangan Spesial Kita',
    polaroidBackNote: 'Di balik foto ini ada doa kecil: semoga kita selalu punya alasan untuk tertawa bersama.',
  },
};

function cloneDefaultCards(): Record<CardKey, CardItem> {
  return JSON.parse(JSON.stringify(DEFAULT_CARDS));
}

function createReceiptSVG(payer: string, amount: string, ref: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="260" viewBox="0 0 220 260">
    <rect width="220" height="260" rx="12" fill="#FAFAF9" stroke="#E4E4E7"/>
    <text x="110" y="34" font-family="sans-serif" font-size="10" font-weight="700" fill="#71717A" text-anchor="middle">BUKTI TRANSFER QRIS</text>
    <text x="110" y="64" font-family="monospace" font-size="20" font-weight="700" fill="#18181B" text-anchor="middle">${amount}</text>
    <line x1="20" y1="84" x2="200" y2="84" stroke="#E4E4E7" stroke-dasharray="3 3"/>
    <text x="20" y="110" font-family="sans-serif" font-size="10" fill="#71717A">Pengirim</text>
    <text x="200" y="110" font-family="sans-serif" font-size="10" font-weight="700" fill="#18181B" text-anchor="end">${payer}</text>
    <text x="20" y="134" font-family="sans-serif" font-size="10" fill="#71717A">No. Ref</text>
    <text x="200" y="134" font-family="monospace" font-size="10" fill="#18181B" text-anchor="end">${ref}</text>
    <rect x="20" y="166" width="180" height="42" rx="8" fill="#ECFDF5" stroke="#A7F3D0"/>
    <text x="110" y="191" font-family="sans-serif" font-size="10" font-weight="700" fill="#065F46" text-anchor="middle">TRANSAKSI BERHASIL</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function createPolaroidMemorySVG(theme: ThemeMode, label: string, slotIndex = 0): string {
  const isPink = theme === 'sahabat';
  const palettes = isPink
    ? [
        ['#FCE7F3', '#FBCFE8', '#EC4899', '#831843'],
        ['#FFE4E6', '#FECDD3', '#E11D48', '#881337'],
        ['#FDF2F8', '#F5D0FE', '#DB2777', '#701A75'],
      ]
    : [
        ['#FEF3C7', '#FDE68A', '#D97706', '#78350F'],
        ['#FFEDD5', '#FED7AA', '#EA580C', '#7C2D12'],
        ['#FEF9C3', '#FDE047', '#CA8A04', '#713F12'],
      ];
  const [bg1, bg2, accent, ink] = palettes[slotIndex % palettes.length];
  const tags = ['MOMENT #01', 'MOMENT #02', 'MOMENT #03'];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220">
    <defs>
      <linearGradient id="g${slotIndex}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="360" height="220" fill="url(#g${slotIndex})"/>
    <circle cx="64" cy="48" r="28" fill="#FFFFFF" opacity="0.5"/>
    <circle cx="300" cy="172" r="36" fill="#FFFFFF" opacity="0.4"/>
    <path d="M180 132 C180 132 142 106 142 82 C142 68 153 59 166 59 C174 59 178.5 64 180 68.5 C181.5 64 186 59 194 59 C207 59 218 68 218 82 C218 106 180 132 180 132 Z" fill="${accent}" opacity="0.88"/>
    <text x="180" y="164" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${ink}" text-anchor="middle">${label}</text>
    <text x="180" y="184" font-family="sans-serif" font-size="10" font-weight="700" fill="${ink}" opacity="0.7" text-anchor="middle">${tags[slotIndex % 3]}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const POLAROID_TEMPLATES: Record<
  PolaroidTemplateKey,
  {
    name: string;
    frameBg: string;
    frameBorder: string;
    textColor: string;
    subTextColor: string;
    accentHex: string;
    canvasBg1: string;
    canvasBg2: string;
    canvasBorder: string;
    canvasInk: string;
  }
> = {
  'rose-love': {
    name: 'Rose Love Film',
    frameBg: 'bg-gradient-to-b from-[#FFF1F5] via-[#FFE4EC] to-[#FFD6E3]',
    frameBorder: 'border-rose-300',
    textColor: 'text-rose-950',
    subTextColor: 'text-rose-700',
    accentHex: '#E11D48',
    canvasBg1: '#FFF1F5',
    canvasBg2: '#FFD6E3',
    canvasBorder: '#FDA4AF',
    canvasInk: '#881337',
  },
  'warm-amber': {
    name: 'Warm Amber Vintage',
    frameBg: 'bg-gradient-to-b from-[#FFFDF5] via-[#FEF3C7] to-[#FDE68A]',
    frameBorder: 'border-amber-300',
    textColor: 'text-amber-950',
    subTextColor: 'text-amber-800',
    accentHex: '#D97706',
    canvasBg1: '#FFFDF5',
    canvasBg2: '#FDE68A',
    canvasBorder: '#FCD34D',
    canvasInk: '#78350F',
  },
  'midnight-star': {
    name: 'Midnight Starlight',
    frameBg: 'bg-gradient-to-b from-[#1E1B4B] via-[#272361] to-[#312E81]',
    frameBorder: 'border-indigo-400/70',
    textColor: 'text-indigo-50',
    subTextColor: 'text-indigo-200',
    accentHex: '#F472B6',
    canvasBg1: '#1E1B4B',
    canvasBg2: '#312E81',
    canvasBorder: '#818CF8',
    canvasInk: '#EEF2FF',
  },
  'minimal-cream': {
    name: 'Minimalist Cream',
    frameBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#FAFAF9] to-[#F4F4F5]',
    frameBorder: 'border-zinc-300',
    textColor: 'text-zinc-900',
    subTextColor: 'text-zinc-500',
    accentHex: '#18181B',
    canvasBg1: '#FFFFFF',
    canvasBg2: '#F4F4F5',
    canvasBorder: '#D4D4D8',
    canvasInk: '#18181B',
  },
};

const DEFAULT_FUTURE_LOCK_ISO = '2026-12-25T00:00';

const INITIAL_ORDERS: CapsuleOrder[] = [
  {
    id: 'ORD-001',
    slug: 'budi-ani',
    theme: 'pasangan',
    recipientName: 'Ani',
    senderName: 'Budi',
    pin: '1126',
    waNumber: '6282266317015',
    songTitle: 'Nadhif Basalamah — Bergema Sampai Selamanya',
    cards: {
      ...cloneDefaultCards(),
      special: {
        ...DEFAULT_CARDS.special,
        unlockAt: DEFAULT_FUTURE_LOCK_ISO,
        polaroidTemplate: 'rose-love',
        polaroidPhotos: [
          createPolaroidMemorySVG('pasangan', 'Pertama Kali Ketemu', 0),
          createPolaroidMemorySVG('pasangan', 'Malam Jadian Kita', 1),
          createPolaroidMemorySVG('pasangan', 'Anniversary Berdua', 2),
        ],
        polaroidCaption: '25 Des • Budi & Ani Photobooth Strip',
        polaroidBackNote:
          'Di balik foto ini ada satu janji kecil: sejauh apa pun langkah kita nanti, aku mau selalu pulang ke pelukan kamu. Happy Anniversary sayang ❤️',
      },
    },
    payment: {
      verified: true,
      payerName: 'Budi Santoso',
      amount: 'Rp 49.000',
      receiptUrl: createReceiptSVG('Budi Santoso', 'Rp 49.000', 'QR-882910'),
    },
    status: 'published',
  },
  {
    id: 'ORD-002',
    slug: 'sarah-bestie',
    theme: 'sahabat',
    recipientName: 'Sarah',
    senderName: 'Nadia',
    pin: '0707',
    waNumber: '6281299887766',
    songTitle: 'BTS — Spring Day (Piano Ver.)',
    cards: {
      ...cloneDefaultCards(),
      kangen: {
        tag: 'Kangen Hangout',
        title: 'Buka saat Sarah kangen hangout',
        body: 'Hai Sarah, walau kita sama-sama sibuk, jadwal ketemu kita tetap prioritas utama!',
      },
      special: {
        tag: 'Friendversary',
        title: 'Happy Friendversary ke-5 Tahun',
        body: 'Terima kasih sudah jadi partner cerita paling aman di segala fase hidupku.',
        unlockAt: '2026-01-01T00:00',
        polaroidTemplate: 'midnight-star',
        polaroidPhotos: [
          createPolaroidMemorySVG('sahabat', 'Konser Bareng', 0),
          createPolaroidMemorySVG('sahabat', 'Ngopi Sore & Curhat', 1),
          createPolaroidMemorySVG('sahabat', 'Bestie 5 Tahun', 2),
        ],
        polaroidCaption: 'Nadia & Sarah • 5 Years Strip',
        polaroidBackNote:
          'Makasih udah selalu dengerin curhat randomku tengah malam. Semoga kita tetap sahabatan sampai nenek-nenek ya bestie! 💖',
      },
    },
    payment: {
      verified: true,
      payerName: 'Nadia Putri',
      amount: 'Rp 49.000',
      receiptUrl: createReceiptSVG('Nadia Putri', 'Rp 49.000', 'GP-441092'),
    },
    status: 'published',
  },
  {
    id: 'ORD-003',
    slug: 'untuk-clara',
    theme: 'pasangan',
    recipientName: 'Clara',
    senderName: 'Dimas',
    pin: '2408',
    waNumber: '6285711223344',
    songTitle: 'Dewa 19 — Kangen (Acoustic)',
    cards: {
      ...cloneDefaultCards(),
      kangen: {
        tag: 'Lagi Kangen',
        title: 'Buka saat Clara lagi kangen',
        body: 'Maaf kalau hari ini kita belum sempat ketemu. Dengerin lagu ini sebentar ya, besok malam aku jemput.',
      },
    },
    payment: {
      verified: false,
      payerName: 'Dimas Pratama',
      amount: 'Rp 49.000',
      receiptUrl: createReceiptSVG('Dimas Pratama', 'Rp 49.000', 'DN-993014'),
    },
    status: 'pending',
  },
];

/* ============================================================================
   3. MASCOT ILLUSTRATION COMPONENT
   ============================================================================ */
function CapsuleMascot({ theme, mood = 'normal' }: { theme: ThemeMode; mood?: 'normal' | 'love' }) {
  if (theme === 'sahabat') {
    if (mood === 'love') {
      return (
        <svg viewBox="0 0 104 102" className="w-full h-full" fill="none">
          <circle cx="52" cy="54" r="42" fill="#FCE7F3" opacity="0.9" />
          <circle cx="52" cy="54" r="32" fill="#FBCFE8" opacity="0.75" />
          <path d="M27 36 C24 49 23 64 28 73 C31 75 35 72 36 66 L68 66 C69 72 73 75 76 73 C81 64 80 49 77 36 C75 21 65 14 52 14 C39 14 29 21 27 36 Z" fill="#4A2545" stroke="#500724" strokeWidth="2.3" />
          <path d="M52 17 L42 11 L44 20 Z M52 17 L62 11 L60 20 Z" fill="#EC4899" stroke="#500724" strokeWidth="1.8" />
          <path d="M36 58 L68 58 L73 84 L31 84 Z" fill="#F472B6" stroke="#500724" strokeWidth="2.3" />
          <path d="M32 37 C32 25 40 20 52 20 C64 20 72 25 72 37 C72 48 64 56 52 56 C40 56 32 48 32 37 Z" fill="#FFE4D6" stroke="#500724" strokeWidth="2.3" />
          <path d="M32 36 C32 23 41 18 52 18 C63 18 72 23 72 36 C69 30 65 27 61 32 C58 26 54 26 52 33 C50 26 46 26 43 32 C39 27 35 30 32 36 Z" fill="#4A2545" stroke="#500724" strokeWidth="2.1" />
          <path d="M38 41 Q42.5 35.5 47 41 M57 41 Q61.5 35.5 66 41" stroke="#500724" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="37" cy="46" rx="4.5" ry="2.5" fill="#F43F5E" opacity="0.65" />
          <ellipse cx="67" cy="46" rx="4.5" ry="2.5" fill="#F43F5E" opacity="0.65" />
          <path d="M48 46.5 Q52 52 56 46.5 Z" fill="#EC4899" stroke="#500724" strokeWidth="1.8" />
          <path d="M52 84 C52 84 36 73 36 63.5 C36 58 40.5 54.5 45.8 54.5 C49 54.5 51 56.2 52 58.2 C53 56.2 55 54.5 58.2 54.5 C63.5 54.5 68 58 68 63.5 C68 73 52 84 52 84 Z" fill="#EC4899" stroke="#500724" strokeWidth="2.3" />
          <circle cx="38" cy="66" r="4" fill="#FFE4D6" stroke="#500724" strokeWidth="2" />
          <circle cx="66" cy="66" r="4" fill="#FFE4D6" stroke="#500724" strokeWidth="2" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 104 100" className="w-full h-full" fill="none">
        <path d="M27 36 C24 49 23 64 28 73 C31 75 35 72 36 66 L68 66 C69 72 73 75 76 73 C81 64 80 49 77 36 C75 21 65 14 52 14 C39 14 29 21 27 36 Z" fill="#4A2545" stroke="#500724" strokeWidth="2.3" />
        <path d="M52 17 L42 11 L44 20 Z M52 17 L62 11 L60 20 Z" fill="#EC4899" stroke="#500724" strokeWidth="1.8" />
        <path d="M36 58 L68 58 L73 83 L31 83 Z" fill="#F472B6" stroke="#500724" strokeWidth="2.3" />
        <path d="M43 58 L52 65 L61 58" fill="#FDF2F8" stroke="#500724" strokeWidth="1.8" />
        <path d="M32 37 C32 25 40 20 52 20 C64 20 72 25 72 37 C72 48 64 56 52 56 C40 56 32 48 32 37 Z" fill="#FFE4D6" stroke="#500724" strokeWidth="2.3" />
        <path d="M32 36 C32 23 41 18 52 18 C63 18 72 23 72 36 C69 30 65 27 61 32 C58 26 54 26 52 33 C50 26 46 26 43 32 C39 27 35 30 32 36 Z" fill="#4A2545" stroke="#500724" strokeWidth="2.1" />
        <circle cx="42.5" cy="41" r="3.4" fill="#500724" />
        <circle cx="43.6" cy="39.8" r="1.2" fill="#FFF" />
        <circle cx="61.5" cy="41" r="3.4" fill="#500724" />
        <circle cx="62.6" cy="39.8" r="1.2" fill="#FFF" />
        <ellipse cx="37" cy="46" rx="4.2" ry="2.4" fill="#F43F5E" opacity="0.6" />
        <ellipse cx="67" cy="46" rx="4.2" ry="2.4" fill="#F43F5E" opacity="0.6" />
        <path d="M48 47 Q52 52 56 47" stroke="#500724" strokeWidth="2.3" strokeLinecap="round" />
        <line x1="78" y1="62" x2="78" y2="79" stroke="#500724" strokeWidth="3" strokeLinecap="round" />
        <circle cx="78" cy="55" r="7.5" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.2" />
        <path d="M78 58.5 C78 58.5 73.5 55.3 73.5 52.8 C73.5 51.2 74.8 50.3 76.2 50.3 C77.1 50.3 77.7 50.8 78 51.4 C78.3 50.8 78.9 50.3 79.8 50.3 C81.2 50.3 82.5 51.2 82.5 52.8 C82.5 55.3 78 58.5 78 58.5 Z" fill="#EC4899" />
      </svg>
    );
  }

  if (mood === 'love') {
    return (
      <svg viewBox="0 0 104 102" className="w-full h-full" fill="none">
        <circle cx="52" cy="54" r="42" fill="#FFE4E6" opacity="0.7" />
        <circle cx="52" cy="54" r="33" fill="#FEF08A" opacity="0.6" />
        <path d="M24 73 Q12 69 15 61 Q20 63 27 65" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.4" />
        <path d="M46 22 L52 13 L58 22 M34 26 L37 18 L43 23" fill="#F59E0B" stroke="#3E2723" strokeWidth="2.2" />
        <path d="M30 43 C30 27 40 21 52 21 C64 21 74 27 74 43 C74 50 71 54 75 62 C79 71 75 86 52 86 C29 86 25 71 29 62 C33 54 30 50 30 43 Z" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.5" />
        <path d="M36 42 Q41.5 35.5 47 42 M57 42 Q62.5 35.5 68 42" stroke="#3E2723" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="35" cy="47.5" rx="5" ry="3" fill="#FB7185" opacity="0.85" />
        <ellipse cx="69" cy="47.5" rx="5" ry="3" fill="#FB7185" opacity="0.85" />
        <path d="M47 48 Q52 54.5 57 48 Z" fill="#FB7185" stroke="#3E2723" strokeWidth="2" />
        <path d="M52 81 C52 81 35 69.5 35 59.5 C35 53.5 40 50 45.5 50 C48.8 50 51 51.8 52 54 C53 51.8 55.2 50 58.5 50 C64 50 69 53.5 69 59.5 C69 69.5 52 81 52 81 Z" fill="#FB7185" stroke="#3E2723" strokeWidth="2.3" />
        <path d="M30 57 Q34 65 42 64 Q44 60 36 53 M74 57 Q70 65 62 64 Q60 60 68 53" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 104 100" className="w-full h-full" fill="none">
      <path d="M24 72 Q12 68 15 60 Q20 62 27 64" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.4" />
      <path d="M46 23 L52 14 L58 23 M34 27 L37 19 L43 24" fill="#F59E0B" stroke="#3E2723" strokeWidth="2.2" />
      <path d="M30 44 C30 28 40 22 52 22 C64 22 74 28 74 44 C74 51 71 55 75 63 C79 72 75 86 52 86 C29 86 25 72 29 63 C33 55 30 51 30 44 Z" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.5" />
      <ellipse cx="52" cy="70" rx="14" ry="12" fill="#FFFBEB" />
      <circle cx="42" cy="44" r="3.8" fill="#3E2723" />
      <circle cx="43.2" cy="42.8" r="1.3" fill="#FFF" />
      <circle cx="62" cy="44" r="3.8" fill="#3E2723" />
      <circle cx="63.2" cy="42.8" r="1.3" fill="#FFF" />
      <ellipse cx="36" cy="49" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.75" />
      <ellipse cx="68" cy="49" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.75" />
      <path d="M47 50 Q52 56 57 50" stroke="#3E2723" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M80 38 L84 34 M83 43 L88 42" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/* ============================================================================
   4. MAIN COMPONENT
   ============================================================================ */
export default function KapsulProductionFlowApp() {
  const [route, setRoute] = useState<AppRoute>('/');
  const [colorScheme, setColorScheme] = useState<ColorScheme>('light');
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 400,
    y: 260,
    active: false,
  });
  const [glitterSparks, setGlitterSparks] = useState<
    { id: number; x: number; y: number; size: number; color: string }[]
  >([]);

  const [ordersDB, setOrdersDB] = useState<CapsuleOrder[]>(INITIAL_ORDERS);
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; emoji: string }[]>([]);
  const [landingMomentTab, setLandingMomentTab] = useState<'envelope' | 'treat' | 'midnight'>('envelope');

  const isDark = colorScheme === 'dark';

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      setColorScheme('dark');
    }
  }, []);

  const showToast = (text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const spawnHearts = (e: React.MouseEvent<HTMLElement>, theme: ThemeMode, count = 10) => {
    const palette = theme === 'sahabat' ? ['💖', '✨', '🌸', '💜'] : ['❤️', '💛', '✨', '🥰'];
    const baseX = e.clientX || (typeof window !== 'undefined' ? window.innerWidth / 2 : 200);
    const baseY = e.clientY || (typeof window !== 'undefined' ? window.innerHeight / 2 : 200);
    const created = Array.from({ length: count }).map((_, idx) => ({
      id: Date.now() + idx + Math.random(),
      x: baseX + (Math.random() - 0.5) * 140,
      y: baseY + (Math.random() - 0.5) * 40,
      emoji: palette[idx % palette.length],
    }));
    setHearts((prev) => [...prev.slice(-24), ...created]);
    setTimeout(() => {
      const ids = new Set(created.map((h) => h.id));
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 1250);
  };

  const copyTextSafe = (text: string, message: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(
        () => showToast(message),
        () => showToast(message)
      );
    } else {
      showToast(message);
    }
  };

  const navigateTo = (target: AppRoute) => {
    setRoute(target);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToOrderWithTheme = (theme: ThemeMode) => {
    setFormTheme(theme);
    setLastSubmittedOrder(null);
    navigateTo('/orders');
  };

  const triggerHoverGlitter = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const palette = ['#FBBF24', '#F472B6', '#FDE68A', '#FB7185'];
    const newSparks = Array.from({ length: 5 }).map((_, idx) => ({
      id: Date.now() + idx + Math.random(),
      x: rect.left + Math.random() * rect.width,
      y: rect.top + Math.random() * rect.height,
      size: 6 + Math.round(Math.random() * 6),
      color: palette[idx % palette.length],
    }));
    setGlitterSparks((prev) => [...prev.slice(-18), ...newSparks]);
    setTimeout(() => {
      const ids = new Set(newSparks.map((s) => s.id));
      setGlitterSparks((prev) => prev.filter((s) => !ids.has(s.id)));
    }, 750);
  };

  // Order Form State (/orders)
  const [formTheme, setFormTheme] = useState<ThemeMode>('pasangan');
  const [formSlug, setFormSlug] = useState('');
  const [formRecipient, setFormRecipient] = useState('');
  const [formSender, setFormSender] = useState('');
  const [formPin, setFormPin] = useState('');
  const [formWa, setFormWa] = useState('');
  const [formSong, setFormSong] = useState('Nadhif Basalamah — Bergema Sampai Selamanya');
  const [formPayer, setFormPayer] = useState('');
  const [activeCardTab, setActiveCardTab] = useState<CardKey>('kangen');
  const [draftCards, setDraftCards] = useState<Record<CardKey, CardItem>>(() => cloneDefaultCards());
  const [draftReceipt, setDraftReceipt] = useState<{ url: string; name: string }>({ url: '', name: '' });
  const [lastSubmittedOrder, setLastSubmittedOrder] = useState<CapsuleOrder | null>(null);

  // Private Admin State (/admin)
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminEmail, setAdminEmail] = useState('owner@kapsul.id');
  const [adminPass, setAdminPass] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState('ORD-003');
  const [adminSearch, setAdminSearch] = useState('');
  const [adminFilter, setAdminFilter] = useState<AdminOrderFilter>('all');
  const [adminPage, setAdminPage] = useState(1);
  const [zoomedReceiptOrderId, setZoomedReceiptOrderId] = useState<string | null>(null);
  const ADMIN_PAGE_SIZE = 7;

  // Live Capsule State (/capsule)
  const [activeCapsuleSlug, setActiveCapsuleSlug] = useState('budi-ani');
  const [capsulePinInput, setCapsulePinInput] = useState('');
  const [capsuleUnlocked, setCapsuleUnlocked] = useState(false);
  const [capsuleOpenedIds, setCapsuleOpenedIds] = useState<CardKey[]>([]);
  const [capsuleEnergy, setCapsuleEnergy] = useState(40);
  const [capsuleCustomFood, setCapsuleCustomFood] = useState('');
  const [capsuleWorryText, setCapsuleWorryText] = useState('');
  const [capsuleQuoteIdx, setCapsuleQuoteIdx] = useState(0);
  const [heroWiggle, setHeroWiggle] = useState(false);

  // Anniversary Time-Lock & 3D Photo Polaroid Flip State
  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const [simulatedUnlockedSlugs, setSimulatedUnlockedSlugs] = useState<Record<string, boolean>>({});
  const [polaroidFlipped, setPolaroidFlipped] = useState<boolean>(false);
  const [downloadingPolaroid, setDownloadingPolaroid] = useState<boolean>(false);
  const [datePickerOpen, setDatePickerOpen] = useState<boolean>(false);
  const [pickerViewDate, setPickerViewDate] = useState<{ year: number; month: number }>(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  // 3D Envelope Sequence, Card Modal & Worry Shredder State
  const [envelopeSeq, setEnvelopeSeq] = useState<{
    cardKey: CardKey;
    stage: 'closed' | 'opening' | 'zooming';
  } | null>(null);
  const [activeModalCardKey, setActiveModalCardKey] = useState<CardKey | null>(null);
  const [shredderFx, setShredderFx] = useState<{
    stage: 'destroy' | 'quote';
    text: string;
    senderName: string;
    theme: ThemeMode;
  } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setDraftReceipt({
        url: String(ev.target?.result || ''),
        name: file.name,
      });
      showToast('Screenshot bukti transfer siap dikirim');
    };
    reader.readAsDataURL(file);
  };

  const handlePolaroidPhotoUpload = (slotIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = String(ev.target?.result || '');
      setDraftCards((prev) => {
        const currentPhotos = [...(prev.special.polaroidPhotos || ['', '', ''])];
        while (currentPhotos.length < 3) currentPhotos.push('');
        currentPhotos[slotIndex] = dataUrl;
        return {
          ...prev,
          special: {
            ...prev.special,
            polaroidPhotos: currentPhotos,
          },
        };
      });
      showToast(`Foto Polaroid #${slotIndex + 1} berhasil dimuat`);
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadPrintablePolaroid = async (
    order: CapsuleOrder,
    photos: string[],
    caption: string,
    templateKey: PolaroidTemplateKey
  ) => {
    if (downloadingPolaroid) return;
    setDownloadingPolaroid(true);
    try {
      const tpl = POLAROID_TEMPLATES[templateKey] || POLAROID_TEMPLATES['rose-love'];
      const stripW = 720;
      const padX = 48;
      const padTop = 56;
      const photoW = stripW - padX * 2;
      const photoH = 380;
      const gapY = 28;
      const footerH = 190;
      const stripH = padTop + photoH * 3 + gapY * 2 + footerH;

      const canvas = document.createElement('canvas');
      canvas.width = stripW;
      canvas.height = stripH;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      const grad = ctx.createLinearGradient(0, 0, 0, stripH);
      grad.addColorStop(0, tpl.canvasBg1);
      grad.addColorStop(1, tpl.canvasBg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, stripW, stripH);

      ctx.strokeStyle = tpl.canvasBorder;
      ctx.lineWidth = 6;
      ctx.strokeRect(18, 18, stripW - 36, stripH - 36);

      ctx.fillStyle = tpl.canvasInk;
      ctx.font = '600 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        `KAPSUL.ID • ${order.senderName.toUpperCase()} & ${order.recipientName.toUpperCase()}`,
        stripW / 2,
        38
      );

      const loadImg = (src: string) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });

      for (let i = 0; i < 3; i++) {
        const y = padTop + i * (photoH + gapY);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(padX - 6, y - 6, photoW + 12, photoH + 12);

        const img = await loadImg(photos[i]);
        const scale = Math.max(photoW / img.width, photoH / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const offsetX = padX + (photoW - drawW) / 2;
        const offsetY = y + (photoH - drawH) / 2;

        ctx.save();
        ctx.beginPath();
        ctx.rect(padX, y, photoW, photoH);
        ctx.clip();
        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
        ctx.restore();
      }

      const footerCenterY = padTop + photoH * 3 + gapY * 2 + 78;
      ctx.fillStyle = tpl.canvasInk;
      ctx.font = 'bold 30px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(caption, stripW / 2, footerCenterY);

      ctx.font = '600 18px sans-serif';
      ctx.globalAlpha = 0.72;
      ctx.fillText(
        `Special Anniversary Photobooth Strip • kapsul.id/${order.slug}`,
        stripW / 2,
        footerCenterY + 42
      );
      ctx.globalAlpha = 1;

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `polaroid-strip-${order.slug}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Strip Polaroid 3 Grid berhasil didownload (Siap Cetak)!');
    } catch {
      showToast('Gagal merender file cetak Polaroid');
    } finally {
      setDownloadingPolaroid(false);
    }
  };

  const handleAutoFillDemo = () => {
    setFormTheme('sahabat');
    setFormSlug('dinda-chingu');
    setFormRecipient('Dinda');
    setFormSender('Tasya');
    setFormPin('1999');
    setFormWa('6281344556677');
    setFormPayer('Tasya Maharani (BCA)');

    const nextCards = cloneDefaultCards();
    nextCards.kangen.title = 'Buka saat Dinda kangen jajan bareng';
    nextCards.kangen.body =
      'Hai Dinda, kangen banget ngopi sore dan cerita panjang lebar bareng kamu pulang kerja!';
    nextCards.special = {
      ...nextCards.special,
      unlockAt: DEFAULT_FUTURE_LOCK_ISO,
      polaroidTemplate: 'rose-love',
      polaroidPhotos: [
        createPolaroidMemorySVG('sahabat', 'First Coffee Date', 0),
        createPolaroidMemorySVG('sahabat', 'Karaoke Malam Minggu', 1),
        createPolaroidMemorySVG('sahabat', 'Bestie Forever', 2),
      ],
      polaroidCaption: 'Tasya & Dinda • Photobooth Strip',
      polaroidBackNote:
        'Terima kasih sudah jadi rumah cerita paling nyaman. Selamat hari spesial kita ya!',
    };
    setDraftCards(nextCards);

    setDraftReceipt({
      url: createReceiptSVG('Tasya Maharani', 'Rp 49.000', 'QR-552104'),
      name: 'bukti-qris-tasya.png',
    });
    showToast('Contoh data pembeli diisi');
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftReceipt.url) {
      showToast('Mohon upload bukti transfer terlebih dahulu');
      return;
    }
    const cleanSlug = formSlug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
    const newOrder: CapsuleOrder = {
      id: `ORD-${String(ordersDB.length + 1).padStart(3, '0')}`,
      slug: cleanSlug || `kapsul-${Date.now()}`,
      theme: formTheme,
      recipientName: formRecipient.trim(),
      senderName: formSender.trim(),
      pin: formPin.trim(),
      waNumber: formWa.trim(),
      songTitle: formSong,
      cards: JSON.parse(JSON.stringify(draftCards)),
      payment: {
        verified: false,
        payerName: formPayer.trim(),
        amount: 'Rp 49.000',
        receiptUrl: draftReceipt.url,
      },
      status: 'pending',
    };

    setOrdersDB((prev) => [newOrder, ...prev]);
    setSelectedOrderId(newOrder.id);
    setLastSubmittedOrder(newOrder);

    setFormSlug('');
    setFormRecipient('');
    setFormSender('');
    setFormPin('');
    setFormWa('');
    setFormPayer('');
    setDraftCards(cloneDefaultCards());
    setDraftReceipt({ url: '', name: '' });

    showToast(`Pesanan /${newOrder.slug} berhasil terkirim!`);
  };

  /* ============================================================================
     PRIVATE ADMIN HANDLERS (/admin)
     ============================================================================ */
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass === 'admin123') {
      setIsAdminAuth(true);
      showToast('Login Owner berhasil');
    } else {
      showToast('Password salah (Demo: admin123)');
    }
  };

  const handleQuickAdminLogin = () => {
    setAdminPass('admin123');
    setIsAdminAuth(true);
    showToast('Login Owner berhasil');
  };

  const handleSeedBulkOrders = () => {
    const samplePairs: [string, ThemeMode, string, string, string, boolean, OrderStatus][] = [
      ['alsa-riko', 'pasangan', 'Alsa', 'Riko', '0912', true, 'published'],
      ['alya-bestie', 'sahabat', 'Alya', 'Rani', '2211', false, 'pending'],
      ['fajar-intan', 'pasangan', 'Intan', 'Fajar', '1708', true, 'published'],
      ['maya-chingu', 'sahabat', 'Maya', 'Siska', '0303', true, 'published'],
      ['for-keisha', 'pasangan', 'Keisha', 'Ardi', '2512', false, 'pending'],
      ['tari-bestie', 'sahabat', 'Tari', 'Putri', '1405', true, 'published'],
      ['kevin-celine', 'pasangan', 'Celine', 'Kevin', '0808', false, 'pending'],
      ['rara-hana', 'sahabat', 'Hana', 'Rara', '1904', true, 'published'],
      ['bagas-devina', 'pasangan', 'Devina', 'Bagas', '3001', true, 'published'],
      ['nisa-aura', 'sahabat', 'Aura', 'Nisa', '1209', false, 'pending'],
      ['rafi-nabila', 'pasangan', 'Nabila', 'Rafi', '0606', true, 'published'],
      ['lisa-jisoo', 'sahabat', 'Lisa', 'Jisoo', '0103', true, 'published'],
    ];

    setOrdersDB((prev) => {
      const existingSlugs = new Set(prev.map((o) => o.slug));
      const additions: CapsuleOrder[] = [];
      samplePairs.forEach(([slug, theme, rec, snd, pin, verified, status]) => {
        if (existingSlugs.has(slug)) return;
        const idx = prev.length + additions.length + 1;
        additions.push({
          id: `ORD-${String(idx).padStart(3, '0')}`,
          slug,
          theme,
          recipientName: rec,
          senderName: snd,
          pin,
          waNumber: '6281234567890',
          songTitle: 'Nadhif Basalamah — Bergema Sampai Selamanya',
          cards: cloneDefaultCards(),
          payment: {
            verified,
            payerName: `${snd} (QRIS)`,
            amount: 'Rp 49.000',
            receiptUrl: createReceiptSVG(snd, 'Rp 49.000', `QR-${100000 + idx}`),
          },
          status,
        });
      });
      const updated = [...prev, ...additions];
      showToast(`Total ${updated.length} pesanan siap dikelola`);
      return updated;
    });
  };

  const handleVerifyPayment = (id: string) => {
    setOrdersDB((prev) =>
      prev.map((o) => (o.id === id ? { ...o, payment: { ...o.payment, verified: true } } : o))
    );
    showToast(`Mutasi ${id} terverifikasi`);
  };

  const handlePublishOrder = (order: CapsuleOrder) => {
    if (!order.payment.verified) {
      showToast('Verifikasi bukti pembayaran terlebih dahulu');
      return;
    }
    setOrdersDB((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: 'published' } : o))
    );
    showToast(`Tautan kapsul.id/${order.slug} aktif & siap dibuka!`);
  };

  /* ============================================================================
     CAPSULE & 3D ENVELOPE HANDLERS (/capsule)
     ============================================================================ */
  const handleChangeCapsuleSlug = (slug: string) => {
    setActiveCapsuleSlug(slug);
    setCapsuleUnlocked(false);
    setCapsulePinInput('');
    setCapsuleOpenedIds([]);
    setCapsuleEnergy(40);
    setCapsuleCustomFood('');
    setCapsuleWorryText('');
  };

  const handlePressCapsulePin = (digit: string, targetPin: string) => {
    if (digit === 'C') {
      setCapsulePinInput('');
      return;
    }
    if (digit === '⌫') {
      setCapsulePinInput((p) => p.slice(0, -1));
      return;
    }
    if (capsulePinInput.length < 4) {
      const next = capsulePinInput + digit;
      setCapsulePinInput(next);
      if (next.length === 4) {
        if (next === targetPin) {
          setCapsuleUnlocked(true);
          showToast('PIN Benar! Kapsul terbuka');
        } else {
          showToast(`PIN salah (Hint: ${targetPin})`);
          setTimeout(() => setCapsulePinInput(''), 250);
        }
      }
    }
  };

  const handleStartEnvelope = (cardKey: CardKey) => {
    setPolaroidFlipped(false);
    setEnvelopeSeq({ cardKey, stage: 'closed' });
  };

  const handleUnfoldEnvelope = () => {
    if (!envelopeSeq || envelopeSeq.stage !== 'closed') return;
    const key = envelopeSeq.cardKey;
    setEnvelopeSeq({ cardKey: key, stage: 'opening' });

    setTimeout(() => {
      setEnvelopeSeq({ cardKey: key, stage: 'zooming' });
    }, 740);

    setTimeout(() => {
      setEnvelopeSeq(null);
      setPolaroidFlipped(false);
      setActiveModalCardKey(key);
      setCapsuleOpenedIds((prev) => (prev.includes(key) ? prev : [...prev, key]));
    }, 1520);
  };

  const isSpecialCardTimeLocked = (order: CapsuleOrder): boolean => {
    if (simulatedUnlockedSlugs[order.slug]) return false;
    const specialCard = order.cards?.special;
    if (!specialCard?.unlockAt) return false;
    const targetMs = new Date(specialCard.unlockAt).getTime();
    if (Number.isNaN(targetMs)) return false;
    return targetMs > nowTick;
  };

  const getCountdownBreakdown = (unlockAt?: string) => {
    if (!unlockAt) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    const diff = Math.max(0, new Date(unlockAt).getTime() - nowTick);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  };

  const handleDestroyWorry = (senderName: string, theme: ThemeMode) => {
    if (!capsuleWorryText.trim()) {
      showToast('Tulis pikiran berisik terlebih dahulu');
      return;
    }
    const text = capsuleWorryText.trim();
    setCapsuleWorryText('');
    setActiveModalCardKey(null);
    setShredderFx({ stage: 'destroy', text, senderName, theme });

    setTimeout(() => {
      setShredderFx({ stage: 'quote', text, senderName, theme });
    }, 950);

    setTimeout(() => {
      setShredderFx(null);
    }, 3300);
  };

  /* ============================================================================
     COMPUTED VALUES
     ============================================================================ */
  const paidCount = ordersDB.filter((o) => o.payment.verified).length;
  const unverifiedCount = ordersDB.length - paidCount;
  const publishedCount = ordersDB.filter((o) => o.status === 'published').length;

  const filteredAdminOrders = ordersDB.filter((o) => {
    if (adminFilter === 'unverified' && o.payment.verified) return false;
    if (adminFilter === 'published' && o.status !== 'published') return false;
    const q = adminSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      o.slug.toLowerCase().includes(q) ||
      o.id.toLowerCase().includes(q) ||
      o.recipientName.toLowerCase().includes(q) ||
      o.senderName.toLowerCase().includes(q) ||
      o.payment.payerName.toLowerCase().includes(q)
    );
  });

  const totalAdminPages = Math.max(1, Math.ceil(filteredAdminOrders.length / ADMIN_PAGE_SIZE));
  const safeAdminPage = Math.min(adminPage, totalAdminPages);
  const startIdx = (safeAdminPage - 1) * ADMIN_PAGE_SIZE;
  const pagedAdminOrders = filteredAdminOrders.slice(startIdx, startIdx + ADMIN_PAGE_SIZE);

  const inspectedOrder = ordersDB.find((o) => o.id === selectedOrderId) || ordersDB[0];
  const zoomedReceiptOrder = zoomedReceiptOrderId
    ? ordersDB.find((o) => o.id === zoomedReceiptOrderId) || null
    : null;

  const activeCapsuleOrder = ordersDB.find((o) => o.slug === activeCapsuleSlug) || ordersDB[0];
  const isPinkCapsule = activeCapsuleOrder?.theme === 'sahabat';

  const capsuleTokens = isPinkCapsule
    ? {
        bg: '#FFF5F9',
        dot: '#FBCFE8',
        cardSoft: '#FCE7F3',
        border: '#EC4899',
        borderSoft: '#F9A8D4',
        textMain: '#500724',
        textSub: '#9D174D',
        accent: '#F472B6',
        heroGrad: 'linear-gradient(135deg, #F9A8D4 0%, #F472B6 55%, #FBCFE8 100%)',
        quotes: [
          `"Minum air putih dulu ${activeCapsuleOrder?.recipientName}! Biar glowing kayak center idol ✨"`,
          `"Kata ${activeCapsuleOrder?.senderName}, kamu sahabat paling ikonik sedunia! 💖"`,
          `"Kalau hari ini berat, istirahat sebentar ya. Aku temenin di sini! 🎤"`,
        ],
      }
    : {
        bg: '#FFFDF5',
        dot: '#FDE68A',
        cardSoft: '#FFF9E6',
        border: '#D97706',
        borderSoft: '#FCD34D',
        textMain: '#3E2723',
        textSub: '#92400E',
        accent: '#FFD93D',
        heroGrad: 'linear-gradient(135deg, #FFD93D 0%, #FFE066 55%, #FDE047 100%)',
        quotes: [
          `"Jangan lupa minum air putih hari ini ya ${activeCapsuleOrder?.recipientName}, rawr~ 💧"`,
          `"Kata ${activeCapsuleOrder?.senderName}, senyum kamu favoritnya nomor satu sedunia! 💛"`,
          `"Kalau hari ini capek, istirahat sebentar nggak apa-apa kok. Nailong temenin! 🦖"`,
        ],
      };

  const cardBadgeStyles: Record<
    CardKey,
    { pill: string; text: string; Icon: React.ComponentType<IconProps> }
  > = {
    kangen: { pill: '#FFE4E6', text: '#9F1239', Icon: Mail },
    capek: { pill: '#FEF3C7', text: '#92400E', Icon: Zap },
    lapar: { pill: '#FFEDD5', text: '#9A3412', Icon: Ticket },
    malam: { pill: '#E0E7FF', text: '#3730A3', Icon: Moon },
    debat: { pill: '#FCE7F3', text: '#9D174D', Icon: Heart },
    special: { pill: '#FEF9C3', text: '#854D0E', Icon: Gift },
  };

  return (
    <div
      onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY, active: true })}
      onMouseLeave={() => setCursorPos((prev) => ({ ...prev, active: false }))}
      className={`min-h-screen flex flex-col transition-colors duration-300 antialiased ${
        isDark
          ? 'bg-[#0C0C0E] text-zinc-100 selection:bg-amber-300 selection:text-zinc-950'
          : 'bg-[#FAFAF9] text-[#18181B] selection:bg-zinc-900 selection:text-white'
      }`}
    >
      {/* Global CSS Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Infant:ital,wght@0,600;0,700;1,600;1,700&family=Great+Vibes&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .font-editorial-serif {
          font-family: 'Playfair Display', 'Cormorant Infant', Georgia, serif;
          letter-spacing: -0.015em;
        }

        .font-sans-clean {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .font-calligraphy {
          font-family: 'Great Vibes', cursive;
          font-weight: 400;
          letter-spacing: 0.015em;
        }

        @keyframes floatSoft {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(2deg); }
        }
        .animate-float-soft { animation: floatSoft 3.2s ease-in-out infinite; }

        @keyframes glitterTwinkle {
          0% { opacity: 0; transform: scale(0.3) rotate(0deg) translateY(0px); }
          45% { opacity: 1; transform: scale(1.15) rotate(35deg) translateY(-8px); }
          100% { opacity: 0; transform: scale(0.4) rotate(75deg) translateY(-18px); }
        }
        .animate-glitter-spark {
          animation: glitterTwinkle 0.72s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes bgHeartbeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.18); }
          28% { transform: scale(0.96); }
          42% { transform: scale(1.14); }
          70% { transform: scale(1); }
        }
        .animate-bg-heartbeat {
          animation: bgHeartbeat 2.6s ease-in-out infinite;
        }
        .animate-bg-heartbeat-slow {
          animation: bgHeartbeat 3.4s ease-in-out infinite;
        }

        @keyframes cupidArrowShoot {
          0% {
            opacity: 0;
            transform: translate3d(-44px, 44px, 0) scale(0.85);
          }
          18% {
            opacity: 1;
            transform: translate3d(-22px, 22px, 0) scale(0.95);
          }
          42%, 78% {
            opacity: 1;
            transform: translate3d(0px, 0px, 0) scale(1);
          }
          92%, 100% {
            opacity: 0;
            transform: translate3d(8px, -8px, 0) scale(1.03);
          }
        }
        .animate-cupid-arrow {
          animation: cupidArrowShoot 4.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        @keyframes piercedHeartReact {
          0%, 38% { transform: scale(1); }
          44% { transform: scale(1.24) rotate(-6deg); }
          54% { transform: scale(0.95) rotate(4deg); }
          64% { transform: scale(1.12) rotate(0deg); }
          100% { transform: scale(1); }
        }
        .animate-pierced-heart {
          animation: piercedHeartReact 4.2s ease-in-out infinite;
        }

        @keyframes orbitHearts {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-orbit-hearts {
          animation: orbitHearts 11s linear infinite;
        }

        @keyframes loveRipple {
          0% { transform: scale(0.85); opacity: 0.65; }
          100% { transform: scale(1.65); opacity: 0; }
        }
        .animate-love-ripple {
          animation: loveRipple 3s ease-out infinite;
        }

        @keyframes envAppear {
          0% { opacity: 0; transform: scale(0.75) translateY(24px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .env-stage-enter { animation: envAppear 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        @keyframes envLetterSlideOutSlot {
          0% { transform: translateY(34px) scale(0.84) rotateX(0deg) translateZ(0px); }
          45% { transform: translateY(-28px) scale(0.88) rotateX(8deg) translateZ(10px); }
          100% { transform: translateY(-96px) scale(0.92) rotateX(14deg) translateZ(26px); }
        }
        .animate-env-letter-slide {
          transform-style: preserve-3d;
          animation: envLetterSlideOutSlot 0.72s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes envCardZoomForward {
          0% { opacity: 1; transform: translateY(-96px) scale(0.92) rotateX(14deg) rotateY(0deg) translateZ(26px); }
          38% { opacity: 1; transform: translateY(-54px) scale(1.04) rotateX(18deg) rotateY(-4deg) translateZ(115px); }
          74% { opacity: 1; transform: translateY(-14px) scale(1.2) rotateX(-5deg) rotateY(3deg) translateZ(215px); }
          100% { opacity: 0; transform: translateY(0px) scale(1.36) rotateX(0deg) rotateY(0deg) translateZ(280px); }
        }
        .animate-env-letter-zoom {
          transform-style: preserve-3d;
          animation: envCardZoomForward 0.78s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes card3dFlipIn {
          0% {
            opacity: 0;
            transform: rotateX(-58deg) rotateY(22deg) scale(0.55) translateZ(-140px);
          }
          58% {
            opacity: 1;
            transform: rotateX(10deg) rotateY(-8deg) scale(1.05) translateZ(35px);
          }
          82% {
            transform: rotateX(-4deg) rotateY(4deg) scale(0.99) translateZ(12px);
          }
          100% {
            opacity: 1;
            transform: rotateX(0deg) rotateY(0deg) scale(1) translateZ(0px);
          }
        }
        .animate-3d-quote-card {
          transform-style: preserve-3d;
          animation: card3dFlipIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .polaroid-3d-scene {
          perspective: 1100px;
        }
        .polaroid-3d-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .polaroid-3d-inner.is-flipped {
          transform: rotateY(180deg);
        }
        .polaroid-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .polaroid-back {
          transform: rotateY(180deg);
        }
      `}</style>

      {/* ==================== CURSOR-FOLLOWING GLOWING HEART ==================== */}
      {cursorPos.active && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursorPos.x - 24}px, ${cursorPos.y - 24}px, 0)`,
          }}
          className="pointer-events-none fixed top-0 left-0 z-30 transition-transform duration-150 ease-out"
        >
          <div className="relative w-12 h-12 flex items-center justify-center">
            <span
              className={`absolute inset-0 rounded-full blur-md animate-bg-heartbeat ${
                isDark ? 'bg-rose-500/35' : 'bg-rose-400/40'
              }`}
            />
            <Heart
              className={`relative w-6 h-6 animate-bg-heartbeat ${
                isDark
                  ? 'text-rose-400 fill-rose-400/80 drop-shadow-[0_0_12px_rgba(251,113,133,0.9)]'
                  : 'text-rose-500 fill-rose-400/85 drop-shadow-[0_0_10px_rgba(244,63,94,0.65)]'
              }`}
            />
          </div>
        </div>
      )}

      {/* ==================== HOVER GLITTER SPARKLES ==================== */}
      {glitterSparks.map((s) => (
        <span
          key={s.id}
          aria-hidden="true"
          style={{ left: `${s.x}px`, top: `${s.y}px`, color: s.color }}
          className="animate-glitter-spark pointer-events-none fixed z-[155] select-none"
        >
          <Sparkles style={{ width: `${s.size}px`, height: `${s.size}px` }} />
        </span>
      ))}

      {/* ==================== FLOATING HEARTS ==================== */}
      {hearts.map((h) => (
        <div
          key={h.id}
          style={{ left: `${h.x}px`, top: `${h.y}px` }}
          className="fixed pointer-events-none z-[150] text-xl select-none animate-bounce"
        >
          {h.emoji}
        </div>
      ))}

      {/* ==================== TOAST NOTIFICATIONS ==================== */}
      <div className="fixed bottom-5 right-5 z-[140] flex flex-col gap-2 max-w-xs w-[90%] pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium border bg-zinc-900 border-zinc-800 text-white"
          >
            {t.text}
          </div>
        ))}
      </div>

      {/* ==================== PUBLIC NAVBAR (WITH LIGHT / DARK TOGGLE) ==================== */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors ${
          isDark
            ? 'bg-[#0C0C0E]/85 border-zinc-800/90'
            : 'bg-white/90 border-[#E4E4E7]'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateTo('/')}
            onMouseEnter={triggerHoverGlitter}
            className="flex items-center gap-2 cursor-pointer text-left"
          >
            <span className={`w-2.5 h-2.5 rounded-full ${isDark ? 'bg-amber-400' : 'bg-zinc-900'}`} />
            <span className={`font-editorial-serif font-bold text-base tracking-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              kapsul.id
            </span>
            <span className={`hidden sm:inline-block text-xs ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
              {route === '/admin' ? '• /admin (Private)' : '• Kado Digital Interaktif'}
            </span>
          </button>

          <nav aria-label="Navigasi Utama" className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                route === '/'
                  ? isDark
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'bg-zinc-100 text-zinc-900 font-semibold'
                  : isDark
                  ? 'text-zinc-400 hover:text-white'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/capsule')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                route === '/capsule'
                  ? isDark
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'bg-zinc-100 text-zinc-900 font-semibold'
                  : isDark
                  ? 'text-zinc-400 hover:text-white'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              Demo Kapsul
            </button>

            <button
              type="button"
              onClick={() => setColorScheme(isDark ? 'light' : 'dark')}
              aria-label={isDark ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
              title={isDark ? 'Mode Terang' : 'Mode Gelap'}
              className={`p-2 rounded-xl border text-xs transition-all cursor-pointer ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 text-amber-300 hover:bg-zinc-800'
                  : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onMouseEnter={triggerHoverGlitter}
              onClick={() => {
                setLastSubmittedOrder(null);
                navigateTo('/orders');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                isDark
                  ? 'bg-amber-300 hover:bg-amber-200 text-zinc-950'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-white'
              }`}
            >
              <span>Buat Kapsul</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>
      </header>

      {/* ==================== MAIN ROUTE OUTLET ==================== */}
      <main className="flex-1 w-full">
        {/* ===================================================================
            ROUTE 1: SEAMLESS NATURAL ROMANTIC LANDING PAGE (/)
           =================================================================== */}
        {route === '/' && (
          <div
            className={`relative overflow-hidden transition-colors ${
              isDark
                ? 'bg-gradient-to-b from-[#130D11] via-[#0E0B0D] to-[#120E10]'
                : 'bg-gradient-to-b from-[#FFF6F8] via-[#FFFDFD] to-[#FFF8F9]'
            }`}
          >
            {/* Natural Organic Ambient Light & Soft Blush Aura */}
            <div
              className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[520px] rounded-full blur-[110px] ${
                isDark
                  ? 'bg-gradient-to-tr from-rose-500/18 via-pink-500/12 to-amber-400/10'
                  : 'bg-gradient-to-tr from-rose-200/55 via-pink-100/45 to-amber-100/35'
              }`}
            />
            <div
              className={`pointer-events-none absolute top-[640px] -left-36 w-[560px] h-[560px] rounded-full blur-[120px] ${
                isDark ? 'bg-pink-500/12' : 'bg-rose-200/35'
              }`}
            />
            <div
              className={`pointer-events-none absolute top-[1180px] -right-32 w-[580px] h-[580px] rounded-full blur-[120px] ${
                isDark ? 'bg-rose-500/12' : 'bg-pink-100/50'
              }`}
            />

            {/* Glassmorphism Frosted Orbs & Beating Heart Background Motifs */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
            >
              <div
                className={`hidden sm:flex items-center justify-center w-20 h-20 rounded-3xl backdrop-blur-md border shadow-xs absolute top-24 left-[7%] -rotate-12 ${
                  isDark
                    ? 'bg-rose-950/25 border-rose-500/20 shadow-[0_8px_32px_rgba(244,63,94,0.1)]'
                    : 'bg-white/45 border-white/80 shadow-[0_8px_32px_rgba(244,63,94,0.08)]'
                }`}
              >
                <Heart
                  className={`w-9 h-9 animate-bg-heartbeat ${
                    isDark ? 'text-rose-400/55 fill-rose-400/35' : 'text-rose-400/75 fill-rose-300/60'
                  }`}
                />
              </div>

              <div
                className={`hidden sm:flex items-center justify-center w-16 h-16 rounded-full backdrop-blur-md border shadow-xs absolute top-44 right-[9%] rotate-12 ${
                  isDark
                    ? 'bg-pink-950/25 border-pink-500/20 shadow-[0_8px_32px_rgba(236,72,153,0.1)]'
                    : 'bg-white/50 border-white/80 shadow-[0_8px_32px_rgba(236,72,153,0.08)]'
                }`}
              >
                <Heart
                  className={`w-7 h-7 animate-bg-heartbeat-slow ${
                    isDark ? 'text-pink-400/55 fill-pink-400/35' : 'text-pink-400/75 fill-pink-300/60'
                  }`}
                />
              </div>

              <div className="absolute top-36 left-1/2 -translate-x-1/2 opacity-40">
                <Heart
                  className={`w-72 h-72 sm:w-96 sm:h-96 animate-bg-heartbeat-slow ${
                    isDark ? 'text-rose-500/10 fill-rose-500/5' : 'text-rose-200/55 fill-rose-100/40'
                  }`}
                />
              </div>
            </div>

            {/* 1. HERO: INTIMATE, VISUAL & BREATHING */}
            <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center">
              <div
                aria-hidden="true"
                className={`pointer-events-none select-none hidden sm:flex items-center justify-center w-24 h-24 rounded-3xl backdrop-blur-md border absolute top-14 right-4 md:right-8 ${
                  isDark
                    ? 'bg-rose-950/30 border-rose-500/25 shadow-[0_8px_32px_rgba(244,63,94,0.15)]'
                    : 'bg-white/55 border-white/85 shadow-[0_8px_32px_rgba(244,63,94,0.1)]'
                }`}
              >
                <svg viewBox="0 0 80 80" className="w-16 h-16 overflow-visible" fill="none">
                  <g className="animate-pierced-heart" style={{ transformOrigin: '42px 38px' }}>
                    <path
                      d="M42 54 C42 54 24 42.5 24 31.5 C24 25.5 28.8 21.5 34.5 21.5 C38 21.5 40.8 23.4 42 25.8 C43.2 23.4 46 21.5 49.5 21.5 C55.2 21.5 60 25.5 60 31.5 C60 42.5 42 54 42 54 Z"
                      fill={isDark ? '#FB7185' : '#F43F5E'}
                      fillOpacity="0.82"
                    />
                  </g>
                  <g className="animate-cupid-arrow">
                    <line
                      x1="14"
                      y1="66"
                      x2="65"
                      y2="15"
                      stroke={isDark ? '#FDE68A' : '#E11D48'}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M57 15 L66 14 L65 23"
                      stroke={isDark ? '#FDE68A' : '#E11D48'}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 66 L12 59 M14 66 L21 68 M19 61 L17 54 M19 61 L26 63"
                      stroke={isDark ? '#FBBF24' : '#FB7185'}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>
                </svg>
              </div>

              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xs border text-xs font-medium mb-8 shadow-2xs ${
                  isDark
                    ? 'bg-zinc-900/90 border-rose-900/70 text-rose-200'
                    : 'bg-white/95 border-rose-200 text-rose-950'
                }`}
              >
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                <span>kapsul.id</span>
                <span className={isDark ? 'text-zinc-700' : 'text-rose-200'}>•</span>
                <span>Satu tautan kecil penuh rasa sayang</span>
              </div>

              <h1
                className={`font-editorial-serif text-4xl sm:text-6xl font-bold tracking-tight leading-[1.12] max-w-3xl mx-auto ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}
              >
                Simpan{' '}
                <span className="font-calligraphy text-5xl sm:text-7xl font-normal text-rose-500 px-1 inline-block leading-none">
                  cintamu
                </span>{' '}
                untuk hari saat kamu tidak di sebelahnya
              </h1>

              <p
                className={`text-base sm:text-lg max-w-lg mx-auto mt-5 leading-relaxed font-normal ${
                  isDark ? 'text-zinc-400' : 'text-[#71717A]'
                }`}
              >
                Enam amplop digital yang hanya bisa dibuka dengan PIN kalian berdua—saat ia rindu, lelah, atau terjaga tengah malam.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9">
                <button
                  type="button"
                  onMouseEnter={triggerHoverGlitter}
                  onClick={() => goToOrderWithTheme('pasangan')}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-sm transition-all active:scale-[0.985] shadow-sm cursor-pointer ${
                    isDark
                      ? 'bg-rose-400 hover:bg-rose-300 text-zinc-950'
                      : 'bg-rose-600 hover:bg-rose-700 text-white'
                  }`}
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Buat Kapsul Cinta</span>
                </button>
                <button
                  type="button"
                  onMouseEnter={triggerHoverGlitter}
                  onClick={() => navigateTo('/capsule')}
                  className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl border font-medium text-sm transition-all active:scale-[0.985] shadow-2xs cursor-pointer ${
                    isDark
                      ? 'bg-zinc-900/90 hover:bg-zinc-800 border-rose-900/60 text-zinc-200'
                      : 'bg-white/95 hover:bg-white border-rose-200 text-zinc-800'
                  }`}
                >
                  Coba Buka Demo
                </button>
              </div>

              <div
                className={`mt-3.5 inline-flex flex-wrap items-center justify-center gap-1.5 text-xs ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                <span>Sekali bayar</span>
                <span className="line-through opacity-70">Rp 200.000</span>
                <span
                  className={`font-bold ${
                    isDark ? 'text-rose-300' : 'text-rose-600'
                  }`}
                >
                  Rp 49.000
                </span>
                <span>• Tautan aktif selamanya</span>
              </div>

              <div className="mt-12 sm:mt-14 max-w-xl mx-auto relative">
                <div
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono shadow-xs absolute -top-3.5 right-6 z-10 ${
                    isDark
                      ? 'bg-indigo-950 border border-indigo-400/50 text-indigo-200'
                      : 'bg-[#1E1B4B] text-indigo-100'
                  }`}
                >
                  <Moon className="w-3 h-3" />
                  <span>02:00 AM</span>
                </div>

                <div
                  onMouseEnter={triggerHoverGlitter}
                  className={`backdrop-blur-xs border rounded-[2rem] p-3 sm:p-4 transition-all ${
                    isDark
                      ? 'bg-zinc-900/90 border-zinc-800 shadow-[0_24px_60px_-20px_rgba(251,191,36,0.12)]'
                      : 'bg-white/95 border-zinc-200/90 shadow-[0_24px_60px_-20px_rgba(217,119,6,0.16)]'
                  }`}
                >
                  <div className="bg-gradient-to-br from-[#FFFDF5] via-[#FFF9E6] to-[#FFFBEB] border border-[#FCD34D] rounded-[1.5rem] p-6 sm:p-8 text-left relative overflow-hidden">
                    <div className="flex items-center justify-between text-xs mb-6">
                      <span className="font-mono font-semibold text-amber-900/90 bg-white/85 px-2.5 py-0.5 rounded-lg border border-amber-200/70">
                        kapsul.id/budi-ani
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-200/75 text-amber-950 font-mono text-[11px] font-semibold">
                        <Lock className="w-3 h-3" />
                        <span>PIN ••••</span>
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                      <div className="w-20 h-20 shrink-0 rounded-2xl bg-white/95 border border-amber-200/80 p-1.5 shadow-2xs animate-float-soft">
                        <CapsuleMascot theme="pasangan" mood="love" />
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-sans-clean font-semibold text-base sm:text-lg text-[#3E2723] leading-snug">
                          “Buka ini kalau hari ini terasa berat. Aku selalu di tim yang sama denganmu.”
                        </p>
                        <p className="text-xs text-[#92400E]/90 font-medium">— Tersimpan di Amplop #02</p>
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-amber-950 font-semibold">
                        <Mail className="w-3.5 h-3.5 text-amber-700" />
                        <span>Ketuk untuk merasakan animasi amplop 3D</span>
                      </div>
                      <button
                        type="button"
                        onMouseEnter={triggerHoverGlitter}
                        onClick={() => {
                          setActiveCapsuleSlug('budi-ani');
                          setCapsuleUnlocked(true);
                          handleStartEnvelope('kangen');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3E2723] hover:opacity-95 text-[#FFFDF5] text-xs font-semibold shadow-xs cursor-pointer"
                      >
                        <span>Buka Amplop 3D</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. SEAMLESS STEP-BY-STEP CONNECTED TIMELINE */}
            <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
              <div
                aria-hidden="true"
                className={`pointer-events-none select-none hidden sm:flex items-center justify-center w-20 h-20 rounded-full backdrop-blur-md border absolute top-10 left-4 md:left-6 ${
                  isDark
                    ? 'bg-pink-950/25 border-pink-500/20'
                    : 'bg-white/55 border-white/85 shadow-[0_8px_28px_rgba(236,72,153,0.08)]'
                }`}
              >
                <div className="relative w-12 h-12 animate-orbit-hearts flex items-center justify-center">
                  <Heart className="w-4 h-4 text-rose-400 fill-rose-400 absolute -top-0.5 left-1/2 -translate-x-1/2" />
                  <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 absolute -bottom-0.5 left-1/2 -translate-x-1/2" />
                </div>
                <span className="absolute w-2 h-2 rounded-full bg-rose-400/60" />
              </div>

              <div className="text-center max-w-md mx-auto mb-12 sm:mb-14">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[11px] font-mono font-semibold mb-2.5 ${
                    isDark ? 'bg-amber-400/15 text-amber-300' : 'bg-amber-100/70 text-amber-900'
                  }`}
                >
                  ALUR SINGKAT
                </span>
                <h2
                  className={`font-editorial-serif text-2xl sm:text-3xl font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  Dari ceritamu, jadi{' '}
                  <span className="font-calligraphy text-3xl sm:text-4xl font-normal text-rose-500 px-1 inline-block leading-none">
                    tautan rahasia
                  </span>{' '}
                  berdua
                </h2>
              </div>

              <div className="relative">
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute top-5 left-[16.66%] right-[16.66%] border-t-2 border-dashed ${
                    isDark ? 'border-zinc-700' : 'border-amber-300/90'
                  }`}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-7 relative">
                  {[
                    {
                      step: '1',
                      Icon: PenTool,
                      iconColor: 'text-amber-500',
                      nodeLight: 'bg-amber-50 border-amber-300 text-amber-950',
                      nodeDark: 'bg-zinc-900 border-amber-400/60 text-amber-300',
                      title: 'Tulis & pilih tema',
                      desc: 'Isi 6 surat singkat, tentukan PIN 4-digit, dan pilih karakter pendampingnya.',
                    },
                    {
                      step: '2',
                      Icon: CreditCard,
                      iconColor: 'text-rose-500',
                      nodeLight: 'bg-rose-50 border-rose-300 text-rose-950',
                      nodeDark: 'bg-zinc-900 border-rose-400/60 text-rose-300',
                      title: 'Konfirmasi QRIS',
                      desc: 'Selesaikan pembayaran Rp 49.000 dan unggah bukti transfer dalam satu halaman.',
                    },
                    {
                      step: '3',
                      Icon: Send,
                      iconColor: 'text-emerald-500',
                      nodeLight: 'bg-emerald-50 border-emerald-300 text-emerald-950',
                      nodeDark: 'bg-zinc-900 border-emerald-400/60 text-emerald-300',
                      title: 'Bagikan tautannya',
                      desc: 'Link kapsul.id/namadia aktif dan siap dibuka lewat animasi amplop 3D.',
                    },
                  ].map((item, index, arr) => {
                    const StepIcon = item.Icon;
                    return (
                      <div
                        key={item.step}
                        onMouseEnter={triggerHoverGlitter}
                        className="relative flex sm:flex-col items-start sm:items-center text-left sm:text-center gap-4 sm:gap-0"
                      >
                        {index < arr.length - 1 && (
                          <div
                            aria-hidden="true"
                            className={`sm:hidden absolute left-5 top-10 bottom-[-32px] border-l-2 border-dashed ${
                              isDark ? 'border-zinc-700' : 'border-amber-300/90'
                            }`}
                          />
                        )}

                        <div
                          className={`relative z-10 w-10 h-10 shrink-0 rounded-full border-2 font-mono text-xs font-extrabold flex items-center justify-center shadow-xs sm:mb-5 ${
                            isDark ? item.nodeDark : item.nodeLight
                          }`}
                        >
                          {item.step}
                        </div>

                        <div
                          className={`backdrop-blur-xs border rounded-2xl p-4 sm:p-5 w-full shadow-2xs space-y-2 transition-colors ${
                            isDark
                              ? 'bg-zinc-900/90 border-zinc-800 hover:border-zinc-700'
                              : 'bg-white/90 border-zinc-200/80 hover:border-amber-300'
                          }`}
                        >
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-zinc-500/10">
                            <StepIcon className={`w-4 h-4 ${item.iconColor}`} />
                          </div>
                          <h3
                            className={`text-sm sm:text-base font-bold ${
                              isDark ? 'text-white' : 'text-zinc-900'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              isDark ? 'text-zinc-400' : 'text-[#71717A]'
                            }`}
                          >
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 3. INTERACTIVE INSIDE-CAPSULE STAGE */}
            <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
              <div
                aria-hidden="true"
                className={`pointer-events-none select-none hidden sm:flex items-center justify-center w-20 h-20 rounded-3xl backdrop-blur-md border absolute top-8 right-4 md:right-6 rotate-6 animate-float-soft ${
                  isDark
                    ? 'bg-rose-950/25 border-rose-500/20'
                    : 'bg-white/55 border-white/85 shadow-[0_8px_28px_rgba(244,63,94,0.08)]'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <Mail className={`w-8 h-8 ${isDark ? 'text-rose-300/75' : 'text-rose-500/80'}`} />
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 absolute -top-1.5 -right-1.5 animate-bg-heartbeat" />
                </div>
              </div>

              <div className="text-center max-w-md mx-auto mb-7">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[11px] font-mono font-semibold mb-2 ${
                    isDark ? 'bg-rose-400/15 text-rose-300' : 'bg-rose-100/75 text-rose-900'
                  }`}
                >
                  APA YANG ADA DI DALAMNYA
                </span>
                <h2
                  className={`font-editorial-serif text-2xl sm:text-3xl font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  Tiga{' '}
                  <span className="font-calligraphy text-3xl sm:text-4xl font-normal text-rose-500 px-1 inline-block leading-none">
                    interaksi
                  </span>{' '}
                  saat ia membuka kapsulmu
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                {(
                  [
                    { key: 'envelope', label: 'Amplop 3D Satu per Satu', Icon: Mail },
                    { key: 'treat', label: 'Kupon Traktiran ke WA', Icon: Ticket },
                    { key: 'midnight', label: 'Penghancur Overthinking', Icon: Moon },
                  ] as const
                ).map((tab) => {
                  const active = landingMomentTab === tab.key;
                  const TabIcon = tab.Icon;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onMouseEnter={triggerHoverGlitter}
                      onClick={() => setLandingMomentTab(tab.key)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? isDark
                            ? 'bg-amber-300 text-zinc-950 shadow-xs'
                            : 'bg-zinc-900 text-white shadow-xs'
                          : isDark
                          ? 'bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-zinc-400'
                          : 'bg-white/90 hover:bg-white border border-zinc-200/90 text-zinc-600'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                onMouseEnter={triggerHoverGlitter}
                className={`backdrop-blur-xs border rounded-[2rem] p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-7 items-center transition-colors ${
                  isDark
                    ? 'bg-zinc-900/90 border-zinc-800 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)]'
                    : 'bg-white/90 border-zinc-200/80 shadow-[0_20px_50px_-24px_rgba(24,24,27,0.1)]'
                }`}
              >
                {landingMomentTab === 'envelope' && (
                  <>
                    <div className="md:col-span-6 space-y-3 text-left">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold ${
                          isDark ? 'bg-rose-400/15 text-rose-300' : 'bg-rose-100/80 text-rose-900'
                        }`}
                      >
                        <Mail className="w-3 h-3" />
                        <span>6 AMPLOP RAHASIA</span>
                      </span>
                      <h3
                        className={`font-editorial-serif text-xl sm:text-2xl font-bold leading-snug ${
                          isDark ? 'text-white' : 'text-zinc-900'
                        }`}
                      >
                        Dibuka satu per satu sesuai suasana hatinya
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-[#71717A]'
                        }`}
                      >
                        Setiap amplop menunggu ketukan tangannya—tutup amplop terbuka dalam ruang 3D, kertas surat meluncur keluar, dan lagumu langsung menemani.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCapsuleSlug('budi-ani');
                          setCapsuleUnlocked(true);
                          handleStartEnvelope('kangen');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold pt-1 cursor-pointer ${
                          isDark
                            ? 'text-rose-300 hover:text-rose-200'
                            : 'text-rose-700 hover:text-rose-900'
                        }`}
                      >
                        <span>Uji coba buka amplop sekarang</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="md:col-span-6">
                      <div className="bg-gradient-to-br from-rose-50 via-[#FFF5F9] to-amber-50/70 border border-rose-200/80 rounded-2xl p-5 space-y-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-rose-900/80">
                          <span>AMPLOP #01 • LAGI KANGEN</span>
                          <span>3D READY</span>
                        </div>
                        <div className="bg-white rounded-xl p-4 border border-rose-200/70 shadow-2xs space-y-1.5">
                          <div className="text-xs font-bold text-zinc-900">Buka saat kamu lagi kangen</div>
                          <p className="font-sans-clean text-xs text-zinc-600 leading-relaxed">
                            “Dengerin lagu ini sebentar ya, kamu selalu jadi rumah favoritku.”
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {landingMomentTab === 'treat' && (
                  <>
                    <div className="md:col-span-6 space-y-3 text-left">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold ${
                          isDark ? 'bg-amber-400/15 text-amber-300' : 'bg-amber-100/80 text-amber-900'
                        }`}
                      >
                        <Ticket className="w-3 h-3" />
                        <span>KUPON TRAKTIRAN</span>
                      </span>
                      <h3
                        className={`font-editorial-serif text-xl sm:text-2xl font-bold leading-snug ${
                          isDark ? 'text-white' : 'text-zinc-900'
                        }`}
                      >
                        Jajanan favoritnya langsung masuk ke WhatsApp-mu
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-[#71717A]'
                        }`}
                      >
                        Saat ia lagi lapar atau bad mood, ia cukup mengetik makanan yang diinginkan lalu menekan satu tombol—kupon langsung terkirim ke chat WA-mu.
                      </p>
                    </div>

                    <div className="md:col-span-6">
                      <div className="bg-gradient-to-br from-amber-50 via-[#FFFDF5] to-orange-50/70 border border-amber-200/80 rounded-2xl p-5 space-y-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-amber-900/80">
                          <span>KUPON ANTI-BAD MOOD</span>
                          <span>WA DIRECT</span>
                        </div>
                        <div className="bg-white rounded-xl p-3.5 border border-amber-200/80 text-xs text-zinc-800 font-medium">
                          “Aku mau makan{' '}
                          <span className="underline decoration-amber-400 font-bold">
                            Matcha Latte & Croissant
                          </span>{' '}
                          maaciww sayang”
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-[11px] font-semibold">
                          <Send className="w-3 h-3" />
                          <span>Terkirim ke WhatsApp Pengirim</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {landingMomentTab === 'midnight' && (
                  <>
                    <div className="md:col-span-6 space-y-3 text-left">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold ${
                          isDark
                            ? 'bg-indigo-400/15 text-indigo-300'
                            : 'bg-indigo-100/80 text-indigo-900'
                        }`}
                      >
                        <Moon className="w-3 h-3" />
                        <span>02:00 AM SAFE SPACE</span>
                      </span>
                      <h3
                        className={`font-editorial-serif text-xl sm:text-2xl font-bold leading-snug ${
                          isDark ? 'text-white' : 'text-zinc-900'
                        }`}
                      >
                        Hancurkan overthinking tanpa jejak tersimpan
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-[#71717A]'
                        }`}
                      >
                        Ruang privat jam 2 pagi untuk menumpahkan pikiran berisik. Begitu dilepas, tulisannya meledak hilang dan berubah menjadi kartu afirmasi hangat darimu.
                      </p>
                    </div>

                    <div className="md:col-span-6">
                      <div className="bg-[#1E1B4B] text-indigo-50 border border-indigo-400/40 rounded-2xl p-5 space-y-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-indigo-300">
                          <span>WORRY SHREDDER</span>
                          <span>ZERO STORAGE</span>
                        </div>
                        <div className="bg-[#282463] rounded-xl p-3.5 border border-indigo-400/30 flex items-center justify-between gap-3">
                          <span className="text-xs font-sans-clean text-indigo-200 line-through">
                            “Takut besok presentasi berantakan...”
                          </span>
                          <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300">
                          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                          <span>“I am here for u — Tidur nyenyak ya.”</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </section>

            {/* 4. TWO CHARACTERS, ONE STORY */}
            <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
              <div
                aria-hidden="true"
                className={`pointer-events-none select-none hidden sm:flex items-center justify-center w-20 h-20 rounded-full backdrop-blur-md border absolute top-10 left-4 md:left-6 -rotate-6 ${
                  isDark
                    ? 'bg-amber-950/20 border-rose-500/20'
                    : 'bg-white/55 border-white/85 shadow-[0_8px_28px_rgba(244,63,94,0.08)]'
                }`}
              >
                <Heart className="w-8 h-8 text-rose-400 fill-rose-400/75 animate-bg-heartbeat" />
                <Sparkles className="w-4 h-4 text-amber-400 absolute top-3 right-3 animate-pulse" />
              </div>

              <div className="text-center max-w-md mx-auto space-y-3">
                <h2
                  className={`font-editorial-serif text-2xl sm:text-3xl font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  Pilih{' '}
                  <span className="font-calligraphy text-3xl sm:text-4xl font-normal text-rose-500 px-1 inline-block leading-none">
                    teman kecilnya
                  </span>
                </h2>
                <div>
                  <span
                    className={`inline-flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium border px-3.5 py-1 rounded-full ${
                      isDark
                        ? 'text-zinc-300 bg-zinc-900/90 border-zinc-800'
                        : 'text-zinc-600 bg-white/95 border-zinc-200/80 shadow-2xs'
                    }`}
                  >
                    <Sparkles className="w-3 h-3 text-rose-400" />
                    <span>Sekali bayar</span>
                    <span className="line-through text-zinc-400">Rp 200.000</span>
                    <strong className={isDark ? 'text-rose-300 font-bold' : 'text-rose-600 font-bold'}>
                      Rp 49.000
                    </strong>
                    <span>• Hemat 75% (Promo Terbatas)</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div
                  onMouseEnter={triggerHoverGlitter}
                  onClick={() => goToOrderWithTheme('pasangan')}
                  className={`group cursor-pointer border rounded-3xl p-6 sm:p-7 transition-all flex flex-col justify-between gap-8 ${
                    isDark
                      ? 'bg-gradient-to-br from-zinc-900/95 to-amber-950/20 border-zinc-800 hover:border-amber-400/50 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)]'
                      : 'bg-gradient-to-br from-[#FFFDF7] to-[#FEF9E7]/70 border-amber-200/65 hover:border-amber-300 shadow-[0_10px_30px_-12px_rgba(24,24,27,0.06)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                        isDark
                          ? 'text-amber-200 bg-amber-400/15'
                          : 'text-amber-950 bg-amber-100/80'
                      }`}
                    >
                      <Heart
                        className={`w-3 h-3 ${
                          isDark
                            ? 'fill-amber-300 text-amber-300'
                            : 'fill-amber-900 text-amber-900'
                        }`}
                      />
                      <span>Untuk Pasangan</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-mono font-semibold group-hover:translate-x-1 transition-transform ${
                        isDark ? 'text-amber-300' : 'text-amber-900'
                      }`}
                    >
                      <span>Pilih</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      className={`w-20 h-20 shrink-0 rounded-2xl border p-1.5 animate-float-soft ${
                        isDark
                          ? 'bg-zinc-950/80 border-zinc-800'
                          : 'bg-white/95 border-amber-200/60'
                      }`}
                    >
                      <CapsuleMascot theme="pasangan" mood="normal" />
                    </div>
                    <div>
                      <h3
                        className={`font-editorial-serif text-lg font-bold ${
                          isDark ? 'text-zinc-100' : 'text-[#3E2723]'
                        }`}
                      >
                        Warm Amber
                      </h3>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-[#92400E]/90'
                        }`}
                      >
                        Hangat untuk pasangan LDR atau kado anniversary kecil yang personal.
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  onMouseEnter={triggerHoverGlitter}
                  onClick={() => goToOrderWithTheme('sahabat')}
                  className={`group cursor-pointer border rounded-3xl p-6 sm:p-7 transition-all flex flex-col justify-between gap-8 ${
                    isDark
                      ? 'bg-gradient-to-br from-zinc-900/95 to-rose-950/25 border-zinc-800 hover:border-rose-400/50 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)]'
                      : 'bg-gradient-to-br from-[#FFF9FB] to-[#FCE7F3]/65 border-rose-200/65 hover:border-rose-300 shadow-[0_10px_30px_-12px_rgba(24,24,27,0.06)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                        isDark
                          ? 'text-rose-200 bg-rose-400/15'
                          : 'text-pink-950 bg-pink-100/80'
                      }`}
                    >
                      <Star
                        className={`w-3 h-3 ${
                          isDark
                            ? 'fill-rose-300 text-rose-300'
                            : 'fill-pink-900 text-pink-900'
                        }`}
                      />
                      <span>Untuk Sahabat</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-mono font-semibold group-hover:translate-x-1 transition-transform ${
                        isDark ? 'text-rose-300' : 'text-pink-900'
                      }`}
                    >
                      <span>Pilih</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      className={`w-20 h-20 shrink-0 rounded-2xl border p-1.5 animate-float-soft ${
                        isDark
                          ? 'bg-zinc-950/80 border-zinc-800'
                          : 'bg-white/95 border-rose-200/60'
                      }`}
                    >
                      <CapsuleMascot theme="sahabat" mood="normal" />
                    </div>
                    <div>
                      <h3
                        className={`font-editorial-serif text-lg font-bold ${
                          isDark ? 'text-zinc-100' : 'text-[#500724]'
                        }`}
                      >
                        Soft Rose
                      </h3>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-[#9D174D]/90'
                        }`}
                      >
                        Ceria untuk sahabat dekat yang sedang butuh penyemangat di hari beratnya.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. WARM CLOSING QUOTE CARD */}
            <section className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-24 sm:pt-14 sm:pb-28">
              <div
                aria-hidden="true"
                className="pointer-events-none select-none flex items-center justify-center w-24 h-24 mx-auto -mb-8 relative z-0"
              >
                <span
                  className={`absolute inset-2 rounded-full border-2 animate-love-ripple ${
                    isDark ? 'border-rose-400/35' : 'border-rose-300/70'
                  }`}
                />
                <div
                  className={`w-12 h-12 rounded-full backdrop-blur-md border flex items-center justify-center ${
                    isDark
                      ? 'bg-rose-950/35 border-rose-500/25'
                      : 'bg-white/65 border-rose-200/80 shadow-xs'
                  }`}
                >
                  <Heart className="w-5 h-5 text-rose-500 fill-rose-500/85 animate-bg-heartbeat" />
                </div>
              </div>

              <div
                onMouseEnter={triggerHoverGlitter}
                className={`backdrop-blur-xs border rounded-[2rem] p-8 sm:p-10 text-center space-y-5 transition-colors ${
                  isDark
                    ? 'bg-zinc-900/90 border-zinc-800 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.55)]'
                    : 'bg-white/95 border-zinc-200/80 shadow-[0_12px_36px_-12px_rgba(24,24,27,0.08)]'
                }`}
              >
                <div className="flex items-center justify-center gap-2 text-amber-400">
                  <Sparkles className="w-4 h-4" />
                  <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
                  <Sparkles className="w-4 h-4" />
                </div>
                <p
                  className={`font-sans-clean font-medium text-lg sm:text-xl leading-snug ${
                    isDark ? 'text-zinc-100' : 'text-zinc-900'
                  }`}
                >
                  “Karena perhatian terbaik sering kali datang dalam bentuk yang paling sederhana.”
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onMouseEnter={triggerHoverGlitter}
                    onClick={() => navigateTo('/orders')}
                    className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-sm transition-all active:scale-[0.985] shadow-sm cursor-pointer ${
                      isDark
                        ? 'bg-amber-300 hover:bg-amber-200 text-zinc-950'
                        : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                    }`}
                  >
                    <span>Mulai Tulis Kapsulmu</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================
            ROUTE 2: CUSTOMER ORDER PAGE (/orders)
           =================================================================== */}
        {route === '/orders' && (
          <section className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <button
                    type="button"
                    onClick={() => navigateTo('/')}
                    className={`inline-flex items-center gap-1 underline cursor-pointer ${
                      isDark ? 'hover:text-white' : 'hover:text-zinc-900'
                    }`}
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Beranda</span>
                  </button>
                  <span>/</span>
                  <span>kapsul.id/orders</span>
                </div>
                <h1
                  className={`font-editorial-serif text-xl sm:text-2xl font-bold tracking-tight mt-1 ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  Form Pemesanan Kapsul Digital
                </h1>
                <p className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-[#71717A]'}`}>
                  Lengkapi detail kapsul, atur isi 6 kartu surat, lalu unggah bukti bayar QRIS.
                </p>
              </div>
              <button
                type="button"
                onMouseEnter={triggerHoverGlitter}
                onClick={handleAutoFillDemo}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium active:scale-[0.985] cursor-pointer ${
                  isDark
                    ? 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-200'
                    : 'bg-white hover:bg-zinc-50 border-[#E4E4E7] text-zinc-700'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Auto-Isi Contoh</span>
              </button>
            </div>

            {lastSubmittedOrder && (
              <div
                className={`border rounded-2xl p-5 space-y-3 ${
                  isDark
                    ? 'bg-emerald-950/40 border-emerald-800/70 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold ${
                        isDark
                          ? 'bg-emerald-900/70 text-emerald-200'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {lastSubmittedOrder.id} • Menunggu Verifikasi Mutasi
                    </span>
                    <h2 className="text-base font-bold mt-1.5">
                      Pesanan untuk {lastSubmittedOrder.recipientName} berhasil diterima!
                    </h2>
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        isDark ? 'text-emerald-200/85' : 'text-emerald-800'
                      }`}
                    >
                      Link pesananmu:{' '}
                      <strong className="font-mono">https://kapsul.id/{lastSubmittedOrder.slug}</strong>{' '}
                      (PIN: <strong className="font-mono">{lastSubmittedOrder.pin}</strong>). Tim kami
                      sedang mengecek bukti transfer QRIS kamu.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const msg = `Halo Admin Kapsul.id, saya sudah kirim pesanan *${lastSubmittedOrder.id}* untuk link *kapsul.id/${lastSubmittedOrder.slug}* atas nama *${lastSubmittedOrder.payment.payerName}*. Mohon dicek ya!`;
                      copyTextSafe(msg, 'Pesan konfirmasi ke WhatsApp Admin disalin');
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Konfirmasi ke WA Admin</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLastSubmittedOrder(null)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-medium cursor-pointer ${
                      isDark
                        ? 'bg-zinc-900 border-emerald-800 text-emerald-200'
                        : 'bg-white border-emerald-200 text-emerald-900'
                    }`}
                  >
                    Buat Pesanan Lain
                  </button>
                </div>
              </div>
            )}

            <form
              onSubmit={handleOrderSubmit}
              className={`border rounded-2xl p-6 sm:p-7 shadow-2xs space-y-7 transition-colors ${
                isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-[#E4E4E7]'
              }`}
            >
              {/* 01. Identitas & URL */}
              <div className="space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  01. Identitas & Tautan Kapsul
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className={`block text-xs font-medium mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Tema Karakter
                    </label>
                    <select
                      value={formTheme}
                      onChange={(e) => setFormTheme(e.target.value as ThemeMode)}
                      className={`w-full rounded-xl border focus:outline-none px-3.5 py-2.5 text-sm ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                          : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                      }`}
                    >
                      <option value="pasangan">Warm Amber — Edisi Pasangan</option>
                      <option value="sahabat">Soft Rose — Edisi Sahabat</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className={`block text-xs font-medium mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Request URL (Slug)
                    </label>
                    <div
                      className={`flex items-center rounded-xl border overflow-hidden ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800 focus-within:border-amber-300'
                          : 'bg-[#FAFAF9] border-[#E4E4E7] focus-within:border-zinc-900 focus-within:bg-white'
                      }`}
                    >
                      <span className="pl-3.5 pr-1 text-xs font-mono text-zinc-400">kapsul.id/</span>
                      <input
                        type="text"
                        required
                        value={formSlug}
                        onChange={(e) => setFormSlug(e.target.value)}
                        placeholder="untuk-nadia"
                        className={`w-full bg-transparent pr-3.5 py-2.5 text-sm font-mono focus:outline-none ${
                          isDark ? 'text-zinc-100' : 'text-zinc-900'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      className={`block text-xs font-medium mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Panggilan Penerima
                    </label>
                    <input
                      type="text"
                      required
                      value={formRecipient}
                      onChange={(e) => setFormRecipient(e.target.value)}
                      placeholder="Nadia"
                      className={`w-full rounded-xl border focus:outline-none px-3.5 py-2.5 text-sm ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                          : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      className={`block text-xs font-medium mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Nama Pengirim
                    </label>
                    <input
                      type="text"
                      required
                      value={formSender}
                      onChange={(e) => setFormSender(e.target.value)}
                      placeholder="Reza"
                      className={`w-full rounded-xl border focus:outline-none px-3.5 py-2.5 text-sm ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                          : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      className={`block text-xs font-medium mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      PIN Rahasia (4 Digit)
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      pattern="\d{4}"
                      required
                      value={formPin}
                      onChange={(e) => setFormPin(e.target.value)}
                      placeholder="1402"
                      className={`w-full rounded-xl border focus:outline-none px-3.5 py-2.5 text-sm font-mono ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                          : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className={`block text-xs font-medium mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Nomor WhatsApp Penerima Kupon
                    </label>
                    <input
                      type="tel"
                      required
                      value={formWa}
                      onChange={(e) => setFormWa(e.target.value)}
                      placeholder="6281234567890"
                      className={`w-full rounded-xl border focus:outline-none px-3.5 py-2.5 text-sm font-mono ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                          : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      className={`block text-xs font-medium mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Lagu Latar
                    </label>
                    <select
                      value={formSong}
                      onChange={(e) => setFormSong(e.target.value)}
                      className={`w-full rounded-xl border focus:outline-none px-3.5 py-2.5 text-sm ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                          : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                      }`}
                    >
                      <option value="Nadhif Basalamah — Bergema Sampai Selamanya">
                        Nadhif Basalamah — Bergema Sampai Selamanya
                      </option>
                      <option value="Dewa 19 — Kangen (Acoustic)">Dewa 19 — Kangen (Acoustic)</option>
                      <option value="BTS — Spring Day (Piano Ver.)">BTS — Spring Day (Piano Ver.)</option>
                      <option value="NewJeans — Ditto (Lo-Fi)">NewJeans — Ditto (Lo-Fi)</option>
                    </select>
                  </div>
                </div>
              </div>

              <hr className={isDark ? 'border-zinc-800' : 'border-[#E4E4E7]'} />

              {/* 02. Custom Wording 6 Kartu */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    02. Custom Wording 6 Kartu
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftCards(cloneDefaultCards());
                      showToast('Template 6 kartu dikembalikan');
                    }}
                    className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${
                      isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset template</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {CARD_KEYS.map((k) => {
                    const active = activeCardTab === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setActiveCardTab(k)}
                        className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                          active
                            ? isDark
                              ? 'border-amber-300 bg-amber-300 text-zinc-950 font-semibold'
                              : 'border-zinc-900 bg-zinc-900 text-white font-semibold'
                            : isDark
                            ? 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                            : 'border-[#E4E4E7] bg-white text-zinc-600 hover:text-zinc-900'
                        }`}
                      >
                        {CARD_SHORT_TABS[k]}
                      </button>
                    );
                  })}
                </div>

                <div
                  className={`border rounded-xl p-4 space-y-3 ${
                    isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-[#FAFAF9] border-[#E4E4E7]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-semibold ${
                        isDark ? 'text-zinc-200' : 'text-zinc-800'
                      }`}
                    >
                      {CARD_EDITOR_TITLES[activeCardTab]}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">cards.{activeCardTab}</span>
                  </div>
                  <input
                    type="text"
                    value={draftCards[activeCardTab]?.title || ''}
                    onChange={(e) =>
                      setDraftCards((prev) => ({
                        ...prev,
                        [activeCardTab]: { ...prev[activeCardTab], title: e.target.value },
                      }))
                    }
                    placeholder="Judul kartu..."
                    className={`w-full rounded-lg border focus:outline-none px-3 py-2 text-sm font-medium ${
                      isDark
                        ? 'bg-zinc-900 border-zinc-800 focus:border-amber-300 text-zinc-100'
                        : 'bg-white border-[#E4E4E7] focus:border-zinc-900 text-zinc-900'
                    }`}
                  />
                  <textarea
                    rows={3}
                    value={draftCards[activeCardTab]?.body || ''}
                    onChange={(e) =>
                      setDraftCards((prev) => ({
                        ...prev,
                        [activeCardTab]: { ...prev[activeCardTab], body: e.target.value },
                      }))
                    }
                    placeholder="Isi surat untuk penerima..."
                    className={`w-full rounded-lg border focus:outline-none p-3 font-sans-clean text-sm leading-relaxed resize-none ${
                      isDark
                        ? 'bg-zinc-900 border-zinc-800 focus:border-amber-300 text-zinc-200'
                        : 'bg-white border-[#E4E4E7] focus:border-zinc-900 text-zinc-800'
                    }`}
                  />

                  {/* Anniversary Time-Lock + 3-Grid Vertical Photobooth Polaroid Config */}
                  {activeCardTab === 'special' && (
                    <div
                      className={`mt-3 pt-3 border-t space-y-3.5 ${
                        isDark ? 'border-zinc-800' : 'border-zinc-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-500">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Time-Locked Capsule & 3-Grid Polaroid Strip</span>
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400">Anniversary Special</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            className={`block text-[11px] font-medium mb-1 ${
                              isDark ? 'text-zinc-400' : 'text-zinc-600'
                            }`}
                          >
                            Tanggal & Jam Kapsul Terbuka
                          </label>
                          <div className="relative">
                            {(() => {
                              const rawVal = draftCards.special.unlockAt || '';
                              const parsedDate = rawVal ? new Date(rawVal) : null;
                              const isValidDate = parsedDate && !Number.isNaN(parsedDate.getTime());
                              const selectedHour = isValidDate
                                ? String(parsedDate.getHours()).padStart(2, '0')
                                : '00';
                              const selectedMinute = isValidDate
                                ? String(parsedDate.getMinutes()).padStart(2, '0')
                                : '00';

                              const MONTH_NAMES = [
                                'Januari',
                                'Februari',
                                'Maret',
                                'April',
                                'Mei',
                                'Juni',
                                'Juli',
                                'Agustus',
                                'September',
                                'Oktober',
                                'November',
                                'Desember',
                              ];
                              const DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

                              const applyDateTimeParts = (
                                year: number,
                                monthZeroBased: number,
                                day: number,
                                hourStr: string,
                                minuteStr: string
                              ) => {
                                const yyyy = String(year);
                                const mm = String(monthZeroBased + 1).padStart(2, '0');
                                const dd = String(day).padStart(2, '0');
                                const isoLocal = `${yyyy}-${mm}-${dd}T${hourStr}:${minuteStr}`;
                                setDraftCards((prev) => ({
                                  ...prev,
                                  special: { ...prev.special, unlockAt: isoLocal },
                                }));
                              };

                              const firstDayOfMonth = new Date(
                                pickerViewDate.year,
                                pickerViewDate.month,
                                1
                              ).getDay();
                              const daysInMonth = new Date(
                                pickerViewDate.year,
                                pickerViewDate.month + 1,
                                0
                              ).getDate();

                              return (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (isValidDate && parsedDate) {
                                        setPickerViewDate({
                                          year: parsedDate.getFullYear(),
                                          month: parsedDate.getMonth(),
                                        });
                                      }
                                      setDatePickerOpen((o) => !o);
                                    }}
                                    className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition cursor-pointer ${
                                      datePickerOpen
                                        ? isDark
                                          ? 'bg-zinc-900 border-amber-300 text-zinc-100 ring-2 ring-amber-300/20'
                                          : 'bg-white border-zinc-900 text-zinc-900 ring-2 ring-zinc-900/10'
                                        : isDark
                                        ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-100'
                                        : 'bg-white border-[#E4E4E7] hover:border-zinc-400 text-zinc-900'
                                    }`}
                                  >
                                    <span className="inline-flex items-center gap-2 truncate">
                                      <Calendar className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                                      {isValidDate && parsedDate ? (
                                        <span className="font-medium truncate">
                                          {parsedDate.toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                          })}{' '}
                                          • <span className="font-mono">{selectedHour}:{selectedMinute}</span>
                                        </span>
                                      ) : (
                                        <span className="text-zinc-400">
                                          Pilih tanggal & jam buka...
                                        </span>
                                      )}
                                    </span>
                                    {rawVal && (
                                      <span
                                        role="button"
                                        tabIndex={0}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setDraftCards((prev) => ({
                                            ...prev,
                                            special: { ...prev.special, unlockAt: '' },
                                          }));
                                        }}
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter' || e.key === ' ') {
                                            e.stopPropagation();
                                            setDraftCards((prev) => ({
                                              ...prev,
                                              special: { ...prev.special, unlockAt: '' },
                                            }));
                                          }
                                        }}
                                        title="Hapus jadwal kunci"
                                        className="p-0.5 rounded-full text-zinc-400 hover:text-rose-500"
                                      >
                                        <X className="w-3 h-3" />
                                      </span>
                                    )}
                                  </button>

                                  {datePickerOpen && (
                                    <div
                                      className={`mt-2 sm:absolute sm:left-0 sm:top-full z-30 w-full sm:w-[292px] rounded-2xl border p-3.5 shadow-xl space-y-3 ${
                                        isDark
                                          ? 'bg-zinc-900 border-zinc-700 text-zinc-100'
                                          : 'bg-white border-zinc-200 text-zinc-900'
                                      }`}
                                    >
                                      {/* Month & Year Navigation */}
                                      <div className="flex items-center justify-between">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setPickerViewDate((prev) =>
                                              prev.month === 0
                                                ? { year: prev.year - 1, month: 11 }
                                                : { year: prev.year, month: prev.month - 1 }
                                            )
                                          }
                                          className={`p-1.5 rounded-xl border transition cursor-pointer ${
                                            isDark
                                              ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-300'
                                              : 'border-zinc-200 hover:bg-zinc-100 text-zinc-600'
                                          }`}
                                        >
                                          <ChevronLeft className="w-3.5 h-3.5" />
                                        </button>
                                        <span className="text-xs font-bold">
                                          {MONTH_NAMES[pickerViewDate.month]} {pickerViewDate.year}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setPickerViewDate((prev) =>
                                              prev.month === 11
                                                ? { year: prev.year + 1, month: 0 }
                                                : { year: prev.year, month: prev.month + 1 }
                                            )
                                          }
                                          className={`p-1.5 rounded-xl border transition cursor-pointer ${
                                            isDark
                                              ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-300'
                                              : 'border-zinc-200 hover:bg-zinc-100 text-zinc-600'
                                          }`}
                                        >
                                          <ChevronRight className="w-3.5 h-3.5" />
                                        </button>
                                      </div>

                                      {/* Weekday Headers */}
                                      <div className="grid grid-cols-7 gap-1 text-center">
                                        {DAY_NAMES.map((d) => (
                                          <div
                                            key={d}
                                            className="text-[10px] font-semibold text-zinc-400 py-0.5"
                                          >
                                            {d}
                                          </div>
                                        ))}
                                      </div>

                                      {/* Calendar Day Cells */}
                                      <div className="grid grid-cols-7 gap-1 text-center">
                                        {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                                          <div key={`empty-${idx}`} className="h-7" />
                                        ))}
                                        {Array.from({ length: daysInMonth }).map((_, idx) => {
                                          const dayNum = idx + 1;
                                          const isSelected =
                                            isValidDate &&
                                            parsedDate &&
                                            parsedDate.getFullYear() === pickerViewDate.year &&
                                            parsedDate.getMonth() === pickerViewDate.month &&
                                            parsedDate.getDate() === dayNum;

                                          return (
                                            <button
                                              key={dayNum}
                                              type="button"
                                              onClick={() =>
                                                applyDateTimeParts(
                                                  pickerViewDate.year,
                                                  pickerViewDate.month,
                                                  dayNum,
                                                  selectedHour,
                                                  selectedMinute
                                                )
                                              }
                                              className={`h-7 rounded-xl text-[11px] font-semibold transition cursor-pointer ${
                                                isSelected
                                                  ? isDark
                                                    ? 'bg-rose-400 text-zinc-950 font-bold shadow-2xs'
                                                    : 'bg-rose-600 text-white font-bold shadow-2xs'
                                                  : isDark
                                                  ? 'hover:bg-zinc-800 text-zinc-200'
                                                  : 'hover:bg-rose-50 hover:text-rose-700 text-zinc-700'
                                              }`}
                                            >
                                              {dayNum}
                                            </button>
                                          );
                                        })}
                                      </div>

                                      {/* Time Selector (Hour & Minute) */}
                                      <div
                                        className={`pt-2.5 border-t flex items-center justify-between gap-2 ${
                                          isDark ? 'border-zinc-800' : 'border-zinc-100'
                                        }`}
                                      >
                                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400">
                                          <Clock className="w-3 h-3" />
                                          <span>Jam Buka</span>
                                        </span>
                                        <div className="flex items-center gap-1 font-mono text-xs">
                                          <select
                                            value={selectedHour}
                                            onChange={(e) => {
                                              const base =
                                                isValidDate && parsedDate ? parsedDate : new Date();
                                              applyDateTimeParts(
                                                base.getFullYear(),
                                                base.getMonth(),
                                                base.getDate(),
                                                e.target.value,
                                                selectedMinute
                                              );
                                            }}
                                            className={`rounded-lg border px-2 py-1 text-xs font-mono focus:outline-none cursor-pointer ${
                                              isDark
                                                ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
                                                : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                                            }`}
                                          >
                                            {Array.from({ length: 24 }).map((_, h) => {
                                              const hh = String(h).padStart(2, '0');
                                              return (
                                                <option key={hh} value={hh}>
                                                  {hh}
                                                </option>
                                              );
                                            })}
                                          </select>
                                          <span>:</span>
                                          <select
                                            value={selectedMinute}
                                            onChange={(e) => {
                                              const base =
                                                isValidDate && parsedDate ? parsedDate : new Date();
                                              applyDateTimeParts(
                                                base.getFullYear(),
                                                base.getMonth(),
                                                base.getDate(),
                                                selectedHour,
                                                e.target.value
                                              );
                                            }}
                                            className={`rounded-lg border px-2 py-1 text-xs font-mono focus:outline-none cursor-pointer ${
                                              isDark
                                                ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
                                                : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                                            }`}
                                          >
                                            {['00', '15', '30', '45'].map((mm) => (
                                              <option key={mm} value={mm}>
                                                {mm}
                                              </option>
                                            ))}
                                          </select>
                                        </div>
                                      </div>

                                      {/* Quick Action Footer */}
                                      <div className="flex items-center justify-between gap-2 pt-1">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const tmr = new Date();
                                            tmr.setDate(tmr.getDate() + 1);
                                            setPickerViewDate({
                                              year: tmr.getFullYear(),
                                              month: tmr.getMonth(),
                                            });
                                            applyDateTimeParts(
                                              tmr.getFullYear(),
                                              tmr.getMonth(),
                                              tmr.getDate(),
                                              '00',
                                              '00'
                                            );
                                          }}
                                          className={`text-[11px] font-semibold underline cursor-pointer ${
                                            isDark ? 'text-rose-300' : 'text-rose-600'
                                          }`}
                                        >
                                          Besok 00:00
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setDatePickerOpen(false)}
                                          className={`px-3 py-1 rounded-xl text-[11px] font-bold cursor-pointer ${
                                            isDark
                                              ? 'bg-amber-300 text-zinc-950'
                                              : 'bg-zinc-900 text-white'
                                          }`}
                                        >
                                          Selesai
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </>
                              );
                            })()}
                          </div>
                        </div>

                        <div>
                          <label
                            className={`block text-[11px] font-medium mb-1 ${
                              isDark ? 'text-zinc-400' : 'text-zinc-600'
                            }`}
                          >
                            Template Background Polaroid
                          </label>
                          <select
                            value={draftCards.special.polaroidTemplate || 'rose-love'}
                            onChange={(e) =>
                              setDraftCards((prev) => ({
                                ...prev,
                                special: {
                                  ...prev.special,
                                  polaroidTemplate: e.target.value as PolaroidTemplateKey,
                                },
                              }))
                            }
                            className={`w-full rounded-lg border focus:outline-none px-3 py-2 text-xs ${
                              isDark
                                ? 'bg-zinc-900 border-zinc-800 focus:border-amber-300 text-zinc-100'
                                : 'bg-white border-[#E4E4E7] focus:border-zinc-900 text-zinc-900'
                            }`}
                          >
                            {(Object.keys(POLAROID_TEMPLATES) as PolaroidTemplateKey[]).map((tplKey) => (
                              <option key={tplKey} value={tplKey}>
                                {POLAROID_TEMPLATES[tplKey].name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          className={`block text-[11px] font-medium mb-1.5 ${
                            isDark ? 'text-zinc-400' : 'text-zinc-600'
                          }`}
                        >
                          Upload 3 Foto Kenangan (Grid 3 Vertikal • Photobooth Strip)
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[0, 1, 2].map((slotIdx) => {
                            const existingPhoto = draftCards.special.polaroidPhotos?.[slotIdx];
                            return (
                              <label
                                key={slotIdx}
                                className={`flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed p-2.5 text-center cursor-pointer transition ${
                                  isDark
                                    ? 'bg-zinc-900 border-zinc-700 hover:border-amber-300 text-zinc-200'
                                    : 'bg-white border-zinc-300 hover:border-zinc-900 text-zinc-700'
                                }`}
                              >
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handlePolaroidPhotoUpload(slotIdx, e)}
                                  className="hidden"
                                />
                                {existingPhoto ? (
                                  <img
                                    src={existingPhoto}
                                    alt={`Slot ${slotIdx + 1}`}
                                    className="w-full h-12 object-cover rounded"
                                  />
                                ) : (
                                  <Camera className="w-4 h-4 text-rose-500" />
                                )}
                                <span className="text-[10px] font-semibold">
                                  {existingPhoto ? `Ganti #${slotIdx + 1}` : `Foto #${slotIdx + 1}`}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            className={`block text-[11px] font-medium mb-1 ${
                              isDark ? 'text-zinc-400' : 'text-zinc-600'
                            }`}
                          >
                            Caption Bawah Strip Polaroid
                          </label>
                          <input
                            type="text"
                            value={draftCards.special.polaroidCaption || ''}
                            onChange={(e) =>
                              setDraftCards((prev) => ({
                                ...prev,
                                special: { ...prev.special, polaroidCaption: e.target.value },
                              }))
                            }
                            placeholder="Contoh: 25 Des • Malam Pertama Kita"
                            className={`w-full rounded-lg border focus:outline-none px-3 py-2 text-xs ${
                              isDark
                                ? 'bg-zinc-900 border-zinc-800 focus:border-amber-300 text-zinc-100'
                                : 'bg-white border-[#E4E4E7] focus:border-zinc-900 text-zinc-900'
                            }`}
                          />
                        </div>

                        <div>
                          <label
                            className={`block text-[11px] font-medium mb-1 ${
                              isDark ? 'text-zinc-400' : 'text-zinc-600'
                            }`}
                          >
                            Pesan Rahasia di Balik Foto (Saat Di-Flip)
                          </label>
                          <input
                            type="text"
                            value={draftCards.special.polaroidBackNote || ''}
                            onChange={(e) =>
                              setDraftCards((prev) => ({
                                ...prev,
                                special: { ...prev.special, polaroidBackNote: e.target.value },
                              }))
                            }
                            placeholder="Catatan manis saat foto diputar..."
                            className={`w-full rounded-lg border focus:outline-none px-3 py-2 text-xs ${
                              isDark
                                ? 'bg-zinc-900 border-zinc-800 focus:border-amber-300 text-zinc-100'
                                : 'bg-white border-[#E4E4E7] focus:border-zinc-900 text-zinc-900'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <hr className={isDark ? 'border-zinc-800' : 'border-[#E4E4E7]'} />

              {/* 03. Pembayaran QRIS & Upload Bukti */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    03. Pembayaran QRIS
                  </span>
                  <span
                    className={`text-sm font-bold font-mono ${
                      isDark ? 'text-amber-300' : 'text-zinc-900'
                    }`}
                  >
                    Rp 49.000
                  </span>
                </div>

                <div
                  className={`grid grid-cols-1 sm:grid-cols-12 gap-4 items-center border rounded-xl p-4 ${
                    isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-[#FAFAF9] border-[#E4E4E7]'
                  }`}
                >
                  <div className="sm:col-span-4 bg-white border border-zinc-200 rounded-xl p-3 text-center">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      Scan QRIS
                    </div>
                    <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto my-2" fill="#18181B">
                      <rect x="8" y="8" width="30" height="30" rx="3" fill="none" stroke="#18181B" strokeWidth="6" />
                      <rect x="16" y="16" width="14" height="14" rx="1" />
                      <rect x="82" y="8" width="30" height="30" rx="3" fill="none" stroke="#18181B" strokeWidth="6" />
                      <rect x="90" y="16" width="14" height="14" rx="1" />
                      <rect x="8" y="82" width="30" height="30" rx="3" fill="none" stroke="#18181B" strokeWidth="6" />
                      <rect x="16" y="90" width="14" height="14" rx="1" />
                      <rect x="48" y="10" width="8" height="8" />
                      <rect x="64" y="10" width="8" height="16" />
                      <rect x="56" y="48" width="12" height="12" rx="2" />
                      <rect x="76" y="48" width="14" height="8" />
                      <rect x="98" y="48" width="14" height="14" />
                      <rect x="48" y="68" width="8" height="14" />
                      <rect x="66" y="68" width="16" height="8" />
                      <rect x="90" y="70" width="12" height="12" />
                      <rect x="48" y="90" width="14" height="8" />
                      <rect x="70" y="86" width="8" height="24" />
                      <rect x="86" y="92" width="24" height="8" />
                    </svg>
                    <div className="text-[10px] text-zinc-500">Kapsul Digital Studio</div>
                  </div>

                  <div className="sm:col-span-8 space-y-3">
                    <div>
                      <label
                        className={`block text-xs font-medium mb-1 ${
                          isDark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        Nama Pengirim Rekening / E-Wallet
                      </label>
                      <input
                        type="text"
                        required
                        value={formPayer}
                        onChange={(e) => setFormPayer(e.target.value)}
                        placeholder="Contoh: Reza Pratama (BCA)"
                        className={`w-full rounded-xl border focus:outline-none px-3.5 py-2 text-sm ${
                          isDark
                            ? 'bg-zinc-900 border-zinc-800 focus:border-amber-300 text-zinc-100'
                            : 'bg-white border-[#E4E4E7] focus:border-zinc-900 text-zinc-900'
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        className={`block text-xs font-medium mb-1 ${
                          isDark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        Upload Screenshot Bukti Transfer
                      </label>
                      <label
                        className={`block cursor-pointer rounded-xl border border-dashed p-3.5 text-center transition ${
                          isDark
                            ? 'border-zinc-700 hover:border-amber-300 bg-zinc-900'
                            : 'border-zinc-300 hover:border-zinc-900 bg-white'
                        }`}
                      >
                        <input type="file" accept="image/*" onChange={handleReceiptUpload} className="hidden" />
                        {draftReceipt.url ? (
                          <div className="flex items-center gap-3 text-left">
                            <img
                              src={draftReceipt.url}
                              alt="Bukti"
                              className="w-10 h-12 object-cover rounded-lg border border-zinc-300 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <div
                                className={`text-xs font-semibold truncate ${
                                  isDark ? 'text-zinc-100' : 'text-zinc-900'
                                }`}
                              >
                                {draftReceipt.name}
                              </div>
                              <div className="text-[11px] text-emerald-500">
                                Siap dikirim ke antrean verifikasi
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <Upload className="w-4 h-4 text-zinc-400" />
                            <div
                              className={`text-xs font-medium ${
                                isDark ? 'text-zinc-300' : 'text-zinc-700'
                              }`}
                            >
                              Klik untuk pilih screenshot transfer
                            </div>
                            <div className="text-[11px] text-zinc-400">PNG, JPG (Maks. 5MB)</div>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between gap-3">
                <span className={`text-xs ${isDark ? 'text-zinc-400' : 'text-[#71717A]'}`}>
                  Status awal: <code className="font-mono">pending</code>
                </span>
                <button
                  type="submit"
                  onMouseEnter={triggerHoverGlitter}
                  className={`inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl font-semibold text-sm active:scale-[0.985] cursor-pointer ${
                    isDark
                      ? 'bg-amber-300 hover:bg-amber-200 text-zinc-950'
                      : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                  }`}
                >
                  <span>Kirim Pesanan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </section>
        )}

        {/* ===================================================================
            ROUTE 3: PRIVATE OWNER DASHBOARD (/admin)
           =================================================================== */}
        {route === '/admin' && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            {!isAdminAuth ? (
              <div className="max-w-sm mx-auto py-8">
                <div
                  className={`border rounded-2xl p-6 sm:p-7 shadow-2xs space-y-5 ${
                    isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E4E4E7]'
                  }`}
                >
                  <div className="space-y-1">
                    <div
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono ${
                        isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-700'
                      }`}
                    >
                      <Lock className="w-3 h-3" />
                      <span>Route: /admin • Private</span>
                    </div>
                    <h1
                      className={`font-editorial-serif text-lg font-bold pt-1 ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      Login Owner Dashboard
                    </h1>
                    <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-[#71717A]'}`}>
                      Rute ini tersembunyi dari navigasi publik dan hanya bisa diakses oleh pemilik sistem.
                    </p>
                  </div>

                  <form onSubmit={handleAdminLogin} className="space-y-3.5">
                    <div>
                      <label
                        className={`block text-xs font-medium mb-1 ${
                          isDark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        Email Owner
                      </label>
                      <input
                        type="email"
                        required
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        className={`w-full rounded-xl border focus:outline-none px-3.5 py-2 text-sm font-mono ${
                          isDark
                            ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                            : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                        }`}
                      />
                    </div>
                    <div>
                      <label
                        className={`block text-xs font-medium mb-1 ${
                          isDark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        Password / Master Key
                      </label>
                      <input
                        type="password"
                        required
                        value={adminPass}
                        onChange={(e) => setAdminPass(e.target.value)}
                        placeholder="Masukkan password..."
                        className={`w-full rounded-xl border focus:outline-none px-3.5 py-2 text-sm font-mono ${
                          isDark
                            ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                            : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                        }`}
                      />
                      <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-400">
                        <span>
                          Demo: <code className="font-mono">admin123</code>
                        </span>
                        <button
                          type="button"
                          onClick={handleQuickAdminLogin}
                          className={`font-semibold underline cursor-pointer ${
                            isDark ? 'text-amber-300' : 'text-zinc-800'
                          }`}
                        >
                          Masuk Instan (Demo)
                        </button>
                      </div>
                    </div>
                    <button
                      type="submit"
                      className={`w-full py-2.5 rounded-xl font-semibold text-sm active:scale-[0.985] cursor-pointer ${
                        isDark
                          ? 'bg-amber-300 hover:bg-amber-200 text-zinc-950'
                          : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                      }`}
                    >
                      Buka Dashboard Saya
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-xs font-mono text-zinc-400">{adminEmail} • /admin</span>
                    </div>
                    <h1
                      className={`font-editorial-serif text-xl font-bold mt-0.5 ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      Dashboard Pesanan & Verifikasi
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAdminAuth(false);
                      setAdminPass('');
                      showToast('Dashboard dikunci kembali');
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-medium cursor-pointer ${
                      isDark
                        ? 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300'
                        : 'bg-white hover:bg-zinc-50 border-[#E4E4E7] text-zinc-700'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Kunci Dashboard</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div
                    className={`border rounded-2xl p-4 ${
                      isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E4E4E7]'
                    }`}
                  >
                    <div className="text-xs text-zinc-400">Sudah Transfer</div>
                    <div className={`text-xl font-bold mt-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      {paidCount} Orang
                    </div>
                    <div className="text-[11px] text-amber-500 mt-0.5">
                      {unverifiedCount > 0 ? `${unverifiedCount} menunggu verifikasi` : 'Semua mutasi valid'}
                    </div>
                  </div>
                  <div
                    className={`border rounded-2xl p-4 ${
                      isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E4E4E7]'
                    }`}
                  >
                    <div className="text-xs text-zinc-400">Total Dana Masuk</div>
                    <div className={`text-xl font-bold mt-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      Rp {(paidCount * 49000).toLocaleString('id-ID')}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">Tabel public.orders</div>
                  </div>
                  <div
                    className={`border rounded-2xl p-4 ${
                      isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E4E4E7]'
                    }`}
                  >
                    <div className="text-xs text-zinc-400">URL Kapsul Aktif</div>
                    <div className={`text-xl font-bold mt-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      {publishedCount} Link
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">Single-repo /[slug]</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <div
                    className={`lg:col-span-5 border rounded-2xl p-4 sm:p-5 space-y-3 ${
                      isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E4E4E7]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h2 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                          Daftar Order Masuk
                        </h2>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-mono ${
                            isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          {ordersDB.length}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleSeedBulkOrders}
                          className={`text-[11px] font-medium underline cursor-pointer ${
                            isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                          }`}
                        >
                          +12 Order
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo('/orders')}
                          className={`text-[11px] font-medium cursor-pointer ${
                            isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                          }`}
                        >
                          + Form
                        </button>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        value={adminSearch}
                        onChange={(e) => {
                          setAdminSearch(e.target.value);
                          setAdminPage(1);
                        }}
                        placeholder="Cari /slug, nama, atau ORD..."
                        className={`w-full rounded-xl border focus:outline-none pl-8 pr-7 py-1.5 text-xs placeholder:text-zinc-500 ${
                          isDark
                            ? 'bg-zinc-950 border-zinc-800 focus:border-amber-300 text-zinc-100'
                            : 'bg-[#FAFAF9] border-[#E4E4E7] focus:border-zinc-900 focus:bg-white text-zinc-900'
                        }`}
                      />
                      <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
                      {adminSearch && (
                        <button
                          type="button"
                          onClick={() => {
                            setAdminSearch('');
                            setAdminPage(1);
                          }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div
                      className={`grid grid-cols-3 gap-1 p-1 rounded-xl border text-[11px] ${
                        isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-[#FAFAF9] border-[#E4E4E7]'
                      }`}
                    >
                      {(
                        [
                          { key: 'all', label: `Semua (${ordersDB.length})` },
                          { key: 'unverified', label: `Cek Bukti (${unverifiedCount})` },
                          { key: 'published', label: `Live (${publishedCount})` },
                        ] as { key: AdminOrderFilter; label: string }[]
                      ).map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => {
                            setAdminFilter(tab.key);
                            setAdminPage(1);
                          }}
                          className={`py-1 px-2 rounded-lg cursor-pointer ${
                            adminFilter === tab.key
                              ? isDark
                                ? 'font-semibold bg-zinc-800 text-white'
                                : 'font-semibold bg-white text-zinc-900 shadow-2xs'
                              : 'font-medium text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <div
                      className={`divide-y border rounded-xl overflow-y-auto max-h-[370px] ${
                        isDark
                          ? 'divide-zinc-800 border-zinc-800 bg-zinc-950'
                          : 'divide-[#E4E4E7] border-[#E4E4E7] bg-white'
                      }`}
                    >
                      {pagedAdminOrders.length === 0 ? (
                        <div className="py-10 px-4 text-center text-xs text-zinc-400">
                          Tidak ada pesanan yang cocok dengan filter saat ini.
                        </div>
                      ) : (
                        pagedAdminOrders.map((o) => {
                          const selected = o.id === inspectedOrder?.id;
                          const dotColor =
                            o.status === 'published'
                              ? 'bg-emerald-500'
                              : o.payment.verified
                              ? 'bg-sky-500'
                              : 'bg-amber-400';

                          return (
                            <div
                              key={o.id}
                              onClick={() => setSelectedOrderId(o.id)}
                              className={`cursor-pointer px-3.5 py-2.5 transition flex items-center justify-between gap-2.5 ${
                                selected
                                  ? isDark
                                    ? 'bg-zinc-800/90'
                                    : 'bg-zinc-100/90'
                                  : isDark
                                  ? 'hover:bg-zinc-900'
                                  : 'hover:bg-[#FAFAF9]'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span
                                      className={`text-xs font-mono font-bold truncate ${
                                        isDark ? 'text-white' : 'text-zinc-900'
                                      }`}
                                    >
                                      /{o.slug}
                                    </span>
                                    <span className="text-[10px] font-mono text-zinc-400 shrink-0">
                                      {o.id}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-zinc-500 truncate">
                                    {o.recipientName} <span className="opacity-50">•</span> {o.senderName}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {o.payment.verified ? (
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${
                                      isDark
                                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/70'
                                        : 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                                    }`}
                                  >
                                    Lunas
                                  </span>
                                ) : (
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${
                                      isDark
                                        ? 'bg-amber-950/60 text-amber-300 border-amber-800/70'
                                        : 'bg-amber-50 text-amber-800 border-amber-200/80'
                                    }`}
                                  >
                                    Cek
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[11px] text-zinc-400">
                      <span>
                        {filteredAdminOrders.length === 0
                          ? '0 pesanan ditemukan'
                          : `Menampilkan ${startIdx + 1}–${Math.min(
                              startIdx + ADMIN_PAGE_SIZE,
                              filteredAdminOrders.length
                            )} dari ${filteredAdminOrders.length}`}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={safeAdminPage <= 1}
                          onClick={() => setAdminPage((p) => Math.max(1, p - 1))}
                          className={`p-1.5 rounded-lg border disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
                            isDark
                              ? 'border-zinc-800 bg-zinc-950 hover:bg-zinc-800'
                              : 'border-[#E4E4E7] bg-white hover:bg-zinc-50'
                          }`}
                        >
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={safeAdminPage >= totalAdminPages}
                          onClick={() => setAdminPage((p) => Math.min(totalAdminPages, p + 1))}
                          className={`p-1.5 rounded-lg border disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
                            isDark
                              ? 'border-zinc-800 bg-zinc-950 hover:bg-zinc-800'
                              : 'border-[#E4E4E7] bg-white hover:bg-zinc-50'
                          }`}
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {inspectedOrder && (
                    <div
                      className={`lg:col-span-7 border rounded-2xl p-5 sm:p-6 space-y-5 ${
                        isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E4E4E7]'
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 border-b pb-4 ${
                          isDark ? 'border-zinc-800' : 'border-[#E4E4E7]'
                        }`}
                      >
                        <div>
                          <span className="text-[11px] font-mono text-zinc-400">Detail & Verifikasi</span>
                          <h3
                            className={`text-base font-bold mt-0.5 ${
                              isDark ? 'text-white' : 'text-zinc-900'
                            }`}
                          >
                            {inspectedOrder.id} • /{inspectedOrder.slug}
                          </h3>
                        </div>
                        {!inspectedOrder.payment.verified ? (
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                              isDark
                                ? 'bg-amber-950/60 text-amber-300 border-amber-800/70'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}
                          >
                            Menunggu verifikasi
                          </span>
                        ) : (
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                              isDark
                                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/70'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            {inspectedOrder.status === 'published' ? 'Published' : 'Siap Publish'}
                          </span>
                        )}
                      </div>

                      <div
                        className={`border rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                          isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-[#FAFAF9] border-[#E4E4E7]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            onClick={() => setZoomedReceiptOrderId(inspectedOrder.id)}
                            src={inspectedOrder.payment.receiptUrl}
                            alt="Bukti"
                            className="w-10 h-12 object-cover rounded-lg border border-zinc-300 cursor-zoom-in shrink-0 bg-white"
                          />
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-semibold truncate ${
                                isDark ? 'text-zinc-100' : 'text-zinc-900'
                              }`}
                            >
                              {inspectedOrder.payment.payerName} • {inspectedOrder.payment.amount}
                            </div>
                            <button
                              type="button"
                              onClick={() => setZoomedReceiptOrderId(inspectedOrder.id)}
                              className="text-[11px] text-zinc-400 hover:text-zinc-200 underline cursor-pointer"
                            >
                              Perbesar bukti transfer
                            </button>
                          </div>
                        </div>
                        <div className="shrink-0 w-full sm:w-auto">
                          {inspectedOrder.payment.verified ? (
                            <span
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium border ${
                                isDark
                                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/70'
                                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Mutasi Valid</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleVerifyPayment(inspectedOrder.id)}
                              className={`w-full sm:w-auto px-3.5 py-1.5 rounded-lg font-semibold text-xs cursor-pointer ${
                                isDark
                                  ? 'bg-amber-300 hover:bg-amber-200 text-zinc-950'
                                  : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                              }`}
                            >
                              Verifikasi Mutasi
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-semibold ${
                              isDark ? 'text-zinc-300' : 'text-zinc-700'
                            }`}
                          >
                            Isi 6 Kartu Kustom
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyTextSafe(
                                `'${inspectedOrder.slug}': ${JSON.stringify(inspectedOrder, null, 2)},`,
                                `Snippet /${inspectedOrder.slug} disalin`
                              )
                            }
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-zinc-200 underline cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                            <span>Copy JSON snippet</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
                          {CARD_KEYS.map((k, idx) => {
                            const c = inspectedOrder.cards[k] || DEFAULT_CARDS[k];
                            return (
                              <div
                                key={k}
                                className={`border rounded-xl p-2.5 ${
                                  isDark
                                    ? 'bg-zinc-950 border-zinc-800'
                                    : 'bg-[#FAFAF9] border-[#E4E4E7]'
                                }`}
                              >
                                <div className="text-[10px] font-medium text-zinc-400">
                                  0{idx + 1} • {c.tag}
                                  {k === 'special' && c.unlockAt ? ' • Time-Locked' : ''}
                                </div>
                                <div
                                  className={`text-xs font-semibold mt-0.5 truncate ${
                                    isDark ? 'text-zinc-100' : 'text-zinc-900'
                                  }`}
                                >
                                  {c.title}
                                </div>
                                <p className="text-[11px] text-zinc-500 mt-0.5 line-clamp-2">{c.body}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="pt-1 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => handlePublishOrder(inspectedOrder)}
                            className={`py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm ${
                              !inspectedOrder.payment.verified
                                ? isDark
                                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                  : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                                : isDark
                                ? 'bg-amber-300 hover:bg-amber-200 text-zinc-950 cursor-pointer'
                                : 'bg-zinc-900 hover:bg-zinc-800 text-white cursor-pointer'
                            }`}
                          >
                            {!inspectedOrder.payment.verified
                              ? 'Verifikasi bukti dulu'
                              : inspectedOrder.status === 'published'
                              ? `Update /${inspectedOrder.slug}`
                              : `Publish /${inspectedOrder.slug}`}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              handleChangeCapsuleSlug(inspectedOrder.slug);
                              navigateTo('/capsule');
                            }}
                            className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border font-medium text-xs sm:text-sm cursor-pointer ${
                              isDark
                                ? 'bg-zinc-950 hover:bg-zinc-800 border-zinc-800 text-zinc-100'
                                : 'bg-white hover:bg-zinc-50 border-[#E4E4E7] text-zinc-900'
                            }`}
                          >
                            <span>Buka Kapsul Penerima</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div
                          className={`pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
                            isDark ? 'border-zinc-800' : 'border-[#E4E4E7]'
                          }`}
                        >
                          <span className="text-zinc-400 font-mono truncate">
                            https://kapsul.id/{inspectedOrder.slug}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const msg = `Halo kak ${inspectedOrder.senderName}, kapsul digital untuk *${inspectedOrder.recipientName}* sudah aktif!\n\nLink: https://kapsul.id/${inspectedOrder.slug}\nPIN: *${inspectedOrder.pin}*\n\nTerima kasih sudah memesan.`;
                              copyTextSafe(msg, 'Pesan serah terima WhatsApp disalin');
                            }}
                            className={`inline-flex items-center gap-1 font-medium cursor-pointer shrink-0 ${
                              isDark ? 'text-amber-300 hover:text-amber-200' : 'text-zinc-700 hover:text-zinc-900'
                            }`}
                          >
                            <span>Salin pesan WhatsApp</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {/* ===================================================================
            ROUTE 4: LIVE CAPSULE RECIPIENT VIEW (/[slug])
           =================================================================== */}
        {route === '/capsule' && activeCapsuleOrder && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-7">
            <div
              className={`max-w-xl mx-auto mb-4 flex items-center justify-between gap-3 border rounded-xl px-3.5 py-2 ${
                isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E4E4E7]'
              }`}
            >
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                <span className="text-xs font-mono text-zinc-400">https://kapsul.id/</span>
                <select
                  value={activeCapsuleSlug}
                  onChange={(e) => handleChangeCapsuleSlug(e.target.value)}
                  className={`bg-transparent text-xs font-mono font-semibold focus:outline-none cursor-pointer ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  {ordersDB.map((o) => (
                    <option key={o.id} value={o.slug} className="text-zinc-900">
                      {o.slug}
                    </option>
                  ))}
                </select>
              </div>
              <span
                className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                  activeCapsuleOrder.status === 'published'
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : 'bg-amber-500/15 text-amber-500'
                }`}
              >
                {activeCapsuleOrder.status}
              </span>
            </div>

            <div
              style={{ borderColor: capsuleTokens.borderSoft }}
              className="max-w-xl mx-auto rounded-[2rem] overflow-hidden shadow-xl border-2 transition-all duration-300"
            >
              {!capsuleUnlocked ? (
                <div
                  style={{
                    backgroundColor: capsuleTokens.bg,
                    backgroundImage: `radial-gradient(${capsuleTokens.dot} 1.2px, transparent 1.2px)`,
                    backgroundSize: '20px 20px',
                  }}
                  className="p-7 sm:p-10 flex flex-col items-center justify-center min-h-[500px] text-center"
                >
                  <div
                    style={{
                      backgroundColor: capsuleTokens.cardSoft,
                      borderColor: capsuleTokens.borderSoft,
                    }}
                    className="w-full max-w-xs border-2 rounded-[2rem] p-6 shadow-md"
                  >
                    <div className="w-24 h-24 mx-auto mb-2 animate-float-soft">
                      <CapsuleMascot theme={activeCapsuleOrder.theme} mood="normal" />
                    </div>
                    <span
                      style={{
                        backgroundColor: '#FFFFFF',
                        color: capsuleTokens.textSub,
                        borderColor: capsuleTokens.borderSoft,
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold border mb-2"
                    >
                      <Lock className="w-3 h-3" />
                      <span>{isPinkCapsule ? 'K-Pop Bestie Capsule' : 'Kapsul Waktu Nailong'}</span>
                    </span>
                    <h2 style={{ color: capsuleTokens.textMain }} className="text-lg font-extrabold">
                      Untuk {activeCapsuleOrder.recipientName}
                    </h2>
                    <p style={{ color: capsuleTokens.textSub }} className="text-xs mt-1">
                      Dari {activeCapsuleOrder.senderName} • PIN:{' '}
                      <strong className="font-mono">{activeCapsuleOrder.pin}</strong>
                      <button
                        type="button"
                        onClick={() => {
                          setCapsulePinInput(activeCapsuleOrder.pin);
                          setCapsuleUnlocked(true);
                        }}
                        className="ml-1 underline font-bold cursor-pointer"
                      >
                        Auto-Isi
                      </button>
                    </p>

                    <div className="flex justify-center gap-3 my-5">
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          style={{
                            backgroundColor:
                              i < capsulePinInput.length ? capsuleTokens.accent : '#FFFFFF',
                            borderColor: capsuleTokens.border,
                          }}
                          className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-200 ${
                            i < capsulePinInput.length ? 'scale-125' : ''
                          }`}
                        />
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-2 max-w-[215px] mx-auto">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => handlePressCapsulePin(k, activeCapsuleOrder.pin)}
                          style={{
                            borderColor: capsuleTokens.borderSoft,
                            color: capsuleTokens.textMain,
                          }}
                          className="h-11 rounded-2xl bg-white hover:opacity-90 border-2 font-mono text-sm font-bold active:scale-[0.98] cursor-pointer"
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    backgroundColor: capsuleTokens.bg,
                    backgroundImage: `radial-gradient(${capsuleTokens.dot} 1.2px, transparent 1.2px)`,
                    backgroundSize: '20px 20px',
                  }}
                  className="p-5 sm:p-7 space-y-5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span
                      style={{
                        borderColor: capsuleTokens.borderSoft,
                        color: capsuleTokens.textMain,
                      }}
                      className="inline-flex items-center gap-1.5 bg-white border-2 px-3 py-1 rounded-full font-bold"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      {capsuleOpenedIds.length} / {CARD_KEYS.length} Kapsul Terbuka
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCapsuleUnlocked(false);
                        setCapsulePinInput('');
                      }}
                      style={{
                        backgroundColor: capsuleTokens.accent,
                        borderColor: capsuleTokens.border,
                        color: isPinkCapsule ? '#FFFFFF' : capsuleTokens.textMain,
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-bold text-xs cursor-pointer"
                    >
                      <Lock className="w-3 h-3" />
                      <span>Kunci</span>
                    </button>
                  </div>

                  <div
                    onMouseEnter={triggerHoverGlitter}
                    onClick={(e) => {
                      spawnHearts(e, activeCapsuleOrder.theme, 8);
                      setHeroWiggle(false);
                      setTimeout(() => setHeroWiggle(true), 10);
                      setCapsuleQuoteIdx((i) => i + 1);
                    }}
                    style={{
                      backgroundImage: capsuleTokens.heroGrad,
                      borderColor: capsuleTokens.border,
                    }}
                    className="cursor-pointer select-none border-2 rounded-3xl p-4 sm:p-5 flex items-center gap-4"
                  >
                    <div
                      className={`w-20 h-20 sm:w-24 sm:h-24 shrink-0 animate-float-soft transition-transform ${
                        heroWiggle ? 'scale-110 -rotate-6' : ''
                      }`}
                    >
                      <CapsuleMascot theme={activeCapsuleOrder.theme} mood="normal" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span
                        style={{ color: capsuleTokens.textSub }}
                        className="inline-flex items-center gap-1 bg-white/95 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold mb-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>TAP KARAKTER BUAT QUOTE</span>
                      </span>
                      <h2
                        style={{ color: isPinkCapsule ? '#FFFFFF' : capsuleTokens.textMain }}
                        className="text-base sm:text-lg font-extrabold leading-snug"
                      >
                        Hai {activeCapsuleOrder.recipientName}, dari {activeCapsuleOrder.senderName}
                      </h2>
                      <div
                        style={{ color: capsuleTokens.textMain }}
                        className="mt-2 bg-white/95 rounded-2xl rounded-tl-sm px-3 py-2 text-xs font-semibold"
                      >
                        {capsuleTokens.quotes[capsuleQuoteIdx % capsuleTokens.quotes.length]}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {CARD_KEYS.map((k) => {
                      const c = activeCapsuleOrder.cards[k] || DEFAULT_CARDS[k];
                      const st = cardBadgeStyles[k];
                      const BadgeIcon = st.Icon;
                      const opened = capsuleOpenedIds.includes(k);
                      const isSpecialLocked = k === 'special' && isSpecialCardTimeLocked(activeCapsuleOrder);

                      return (
                        <div
                          key={k}
                          onMouseEnter={triggerHoverGlitter}
                          onClick={() => handleStartEnvelope(k)}
                          style={{ borderColor: capsuleTokens.borderSoft }}
                          className="cursor-pointer bg-white hover:shadow-md rounded-3xl p-4 border-2 transition flex flex-col justify-between relative overflow-hidden"
                        >
                          <div
                            style={{
                              backgroundColor: isSpecialLocked
                                ? '#F59E0B'
                                : opened
                                ? '#34D399'
                                : capsuleTokens.accent,
                            }}
                            className="absolute top-0 left-0 right-0 h-1.5"
                          />
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2.5 pt-1">
                              <span
                                style={{ backgroundColor: st.pill, color: st.text }}
                                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                              >
                                <BadgeIcon className="w-3 h-3" />
                                <span>{String(c.tag || '')}</span>
                              </span>
                              {isSpecialLocked ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                                  <Lock className="w-2.5 h-2.5" />
                                  <span>Time-Locked</span>
                                </span>
                              ) : (
                                <span
                                  className={`text-[11px] font-bold ${
                                    opened ? 'text-emerald-600' : 'text-rose-500'
                                  }`}
                                >
                                  {opened ? '✓ Dibuka' : '● Baru'}
                                </span>
                              )}
                            </div>
                            <h3
                              style={{ color: capsuleTokens.textMain }}
                              className="font-bold text-sm leading-snug"
                            >
                              {String(c.title || '')}
                            </h3>
                            <p className="text-xs text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
                              {isSpecialLocked
                                ? 'Terkunci sampai tanggal Anniversary tiba. Ketuk untuk melihat hitung mundur.'
                                : String(c.body || '')}
                            </p>
                          </div>
                          <div
                            style={{ color: capsuleTokens.textSub }}
                            className="mt-3.5 pt-2 border-t border-dashed border-zinc-200 flex items-center justify-between text-[11px] font-bold"
                          >
                            <span>
                              {isSpecialLocked
                                ? 'Menunggu Hari-H'
                                : `Dari ${String(activeCapsuleOrder.senderName || '')}`}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <span>{isSpecialLocked ? 'Lihat Countdown' : 'Buka Amplop'}</span>
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* ==================== MINIMAL FOOTER (SECRET /admin ENTRY POINT) ==================== */}
      <footer
        className={`border-t transition-colors ${
          isDark ? 'border-zinc-800/90 bg-[#0C0C0E]' : 'border-[#E4E4E7] bg-white'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className={`font-semibold ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>
              kapsul.id
            </span>
            <span>• Kado Digital Interaktif</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className={`cursor-pointer ${isDark ? 'hover:text-white' : 'hover:text-zinc-900'}`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/orders')}
              className={`cursor-pointer ${isDark ? 'hover:text-white' : 'hover:text-zinc-900'}`}
            >
              Pesan (/orders)
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/admin')}
              title="Akses Privat Owner (/admin)"
              className={`font-mono text-[11px] cursor-pointer ${
                isDark ? 'text-zinc-600 hover:text-zinc-300' : 'text-zinc-400 hover:text-zinc-800'
              }`}
            >
              /admin
            </button>
          </div>
        </div>
      </footer>

      {/* ==================== MODAL: ZOOM RECEIPT ==================== */}
      {zoomedReceiptOrder && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedReceiptOrderId(null);
          }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-zinc-950/60 backdrop-blur-xs p-4"
        >
          <div
            className={`w-full max-w-sm border rounded-3xl p-5 space-y-4 shadow-2xl ${
              isDark ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-[#E4E4E7] text-zinc-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-zinc-400">Bukti Transfer • {zoomedReceiptOrder.id}</div>
                <h4 className="text-sm font-bold">{zoomedReceiptOrder.payment.payerName}</h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomedReceiptOrderId(null)}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs cursor-pointer ${
                  isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              className={`rounded-2xl p-4 flex justify-center border ${
                isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-[#FAFAF9] border-[#E4E4E7]'
              }`}
            >
              <img
                src={zoomedReceiptOrder.payment.receiptUrl}
                alt="Bukti Transfer"
                className="max-h-72 rounded-xl"
              />
            </div>
            {!zoomedReceiptOrder.payment.verified && (
              <button
                type="button"
                onClick={() => {
                  handleVerifyPayment(zoomedReceiptOrder.id);
                  setZoomedReceiptOrderId(null);
                }}
                className={`w-full py-2.5 rounded-xl font-semibold text-xs cursor-pointer ${
                  isDark ? 'bg-amber-300 text-zinc-950' : 'bg-zinc-900 text-white'
                }`}
              >
                Konfirmasi Mutasi Valid
              </button>
            )}
          </div>
        </div>
      )}

      {/* ==================== 3D INTERACTIVE ENVELOPE OVERLAY ==================== */}
      {envelopeSeq && activeCapsuleOrder && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget && envelopeSeq.stage === 'closed') {
              setEnvelopeSeq(null);
            }
          }}
          style={{ perspective: '1200px' }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-zinc-950/60 backdrop-blur-xs px-4"
        >
          {(() => {
            const c = activeCapsuleOrder.cards[envelopeSeq.cardKey] || DEFAULT_CARDS[envelopeSeq.cardKey];
            const flapColor = isPinkCapsule ? '#F472B6' : '#FFD93D';
            const bodyColor = isPinkCapsule ? '#FCE7F3' : '#FFF9E6';
            const backColor = isPinkCapsule ? '#F9A8D4' : '#FCD34D';
            const cavityColor = isPinkCapsule ? '#831843' : '#451A03';
            const strokeColor = isPinkCapsule ? '#9D174D' : '#92400E';

            return (
              <>
                <div
                  onClick={handleUnfoldEnvelope}
                  style={{ transformStyle: 'preserve-3d' }}
                  className={`env-stage-enter relative w-72 sm:w-80 h-48 sm:h-52 flex items-center justify-center transition-transform ${
                    envelopeSeq.stage === 'closed'
                      ? 'cursor-pointer hover:scale-[1.03]'
                      : 'pointer-events-none'
                  }`}
                >
                  <div
                    style={{ backgroundColor: backColor, borderColor: strokeColor }}
                    className={`absolute inset-0 rounded-2xl border-2 shadow-2xl transition-opacity duration-300 ${
                      envelopeSeq.stage === 'zooming' ? 'opacity-15' : 'opacity-100'
                    }`}
                  >
                    <div
                      style={{ backgroundColor: cavityColor }}
                      className="mx-3 mt-2 h-16 rounded-t-xl opacity-35"
                    />
                  </div>

                  <div
                    style={{
                      borderColor: strokeColor,
                      transform:
                        envelopeSeq.stage === 'closed'
                          ? 'translateY(34px) scale(0.84)'
                          : undefined,
                      zIndex: envelopeSeq.stage === 'zooming' ? 40 : 15,
                    }}
                    className={`w-[84%] h-[82%] bg-white border-2 rounded-2xl p-4 shadow-xl flex flex-col justify-between ${
                      envelopeSeq.stage === 'opening'
                        ? 'animate-env-letter-slide'
                        : envelopeSeq.stage === 'zooming'
                        ? 'animate-env-letter-zoom'
                        : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700">
                        {c.tag}
                      </span>
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          isPinkCapsule
                            ? 'fill-pink-500 text-pink-500'
                            : 'fill-amber-400 text-amber-500'
                        }`}
                      />
                    </div>
                    <div className="my-auto text-center">
                      <div className="font-bold text-xs sm:text-sm text-zinc-900 line-clamp-2">{c.title}</div>
                      <div className="mt-2 space-y-1.5 opacity-45">
                        <div className="h-1.5 bg-zinc-300 rounded-full w-4/5 mx-auto" />
                        <div className="h-1.5 bg-zinc-300 rounded-full w-3/5 mx-auto" />
                      </div>
                    </div>
                    <div className="text-[10px] font-semibold text-zinc-400 text-center">Membuka surat...</div>
                  </div>

                  <svg
                    viewBox="0 0 320 208"
                    className={`absolute inset-0 w-full h-full z-20 pointer-events-none transition-opacity duration-300 ${
                      envelopeSeq.stage === 'zooming' ? 'opacity-15' : 'opacity-100'
                    }`}
                    fill="none"
                  >
                    <path
                      d="M2 14 L160 118 L318 14 L318 194 Q318 206 306 206 L14 206 Q2 206 2 194 Z"
                      fill={bodyColor}
                      stroke={strokeColor}
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <div
                    style={{
                      transformOrigin: 'top center',
                      transform: envelopeSeq.stage === 'closed' ? 'rotateX(0deg)' : 'rotateX(180deg)',
                      zIndex: envelopeSeq.stage === 'closed' ? 30 : 5,
                    }}
                    className={`absolute top-0 left-0 right-0 h-[58%] pointer-events-none transition-all duration-500 ease-in-out ${
                      envelopeSeq.stage === 'zooming' ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    <svg viewBox="0 0 320 120" className="w-full h-full" fill="none">
                      <path
                        d="M2 12 Q2 2 14 2 L306 2 Q318 2 318 12 L160 116 Z"
                        fill={flapColor}
                        stroke={strokeColor}
                        strokeWidth="4"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div
                      style={{ borderColor: strokeColor }}
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-11 h-11 rounded-full bg-white border-2 shadow-md flex items-center justify-center animate-pulse ${
                        envelopeSeq.stage === 'closed' ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isPinkCapsule
                            ? 'fill-pink-500 text-pink-500'
                            : 'fill-amber-400 text-amber-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {envelopeSeq.stage === 'closed' && (
                  <button
                    type="button"
                    onClick={handleUnfoldEnvelope}
                    style={{ borderColor: strokeColor }}
                    className="mt-6 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border-2 text-xs font-extrabold text-zinc-900 shadow-lg animate-bounce cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Tap amplop untuk membuka</span>
                  </button>
                )}
              </>
            );
          })()}
        </div>
      )}

      {/* ==================== MODAL: CAPSULE LETTER CONTENT ==================== */}
      {activeModalCardKey && activeCapsuleOrder && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalCardKey(null);
          }}
          className="fixed inset-0 z-[105] flex items-end sm:items-center justify-center bg-zinc-950/50 backdrop-blur-xs p-0 sm:p-4"
        >
          {(() => {
            const c = activeCapsuleOrder.cards[activeModalCardKey] || DEFAULT_CARDS[activeModalCardKey];
            const isNight = activeModalCardKey === 'malam';
            const isSpecialLocked =
              activeModalCardKey === 'special' && isSpecialCardTimeLocked(activeCapsuleOrder);
            const surfaceClass = isNight
              ? 'bg-[#1E1B4B] text-indigo-50 border-indigo-400'
              : isPinkCapsule
              ? 'bg-[#FFF5F9] text-[#500724] border-[#EC4899]'
              : 'bg-[#FFFDF5] text-[#3E2723] border-[#D97706]';

            const chosenFood = capsuleCustomFood.trim() || 'Ice Chocolate & Toast Hangat';
            const countdown = getCountdownBreakdown(c.unlockAt);
            const templateKey: PolaroidTemplateKey =
              c.polaroidTemplate || (isPinkCapsule ? 'rose-love' : 'warm-amber');
            const activeTpl = POLAROID_TEMPLATES[templateKey] || POLAROID_TEMPLATES['rose-love'];
            const polaroidPhotos: string[] = [0, 1, 2].map(
              (idx) =>
                c.polaroidPhotos?.[idx] ||
                (idx === 0 && c.polaroidImage ? c.polaroidImage : '') ||
                createPolaroidMemorySVG(
                  activeCapsuleOrder.theme,
                  `${activeCapsuleOrder.senderName} & ${activeCapsuleOrder.recipientName}`,
                  idx
                )
            );
            const polaroidCaption =
              c.polaroidCaption || `Kenangan Spesial • ${activeCapsuleOrder.recipientName}`;
            const polaroidBackNote =
              c.polaroidBackNote ||
              `Terima kasih sudah hadir dan membuat setiap hari terasa lebih berarti. Selamat hari spesial kita!`;

            return (
              <div
                className={`w-full max-w-md max-h-[88vh] overflow-y-auto shadow-2xl ${surfaceClass} border-2 p-5 sm:p-6 rounded-t-3xl sm:rounded-3xl space-y-4`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-11 h-11 rounded-2xl bg-white p-1">
                      <CapsuleMascot
                        theme={activeCapsuleOrder.theme}
                        mood={
                          activeModalCardKey === 'capek' && capsuleEnergy >= 100
                            ? 'love'
                            : activeModalCardKey === 'special' && !isSpecialLocked
                            ? 'love'
                            : 'normal'
                        }
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold opacity-75">{c.tag}</span>
                      <h4 className="text-base font-extrabold leading-tight">{c.title}</h4>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveModalCardKey(null)}
                    className="w-8 h-8 rounded-full bg-white/90 text-zinc-800 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {isSpecialLocked ? (
                  <div className="bg-white border-2 border-amber-300 rounded-2xl p-5 text-center space-y-4 text-zinc-900">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold">
                      <Lock className="w-3 h-3" />
                      <span>TIME-LOCKED ANNIVERSARY CAPSULE</span>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Amplop & foto Polaroid rahasia dari{' '}
                      <strong>{activeCapsuleOrder.senderName}</strong> masih terkunci rapat sampai
                      tanggal spesial kalian tiba:
                    </p>

                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { label: 'Hari', val: countdown.days },
                        { label: 'Jam', val: countdown.hours },
                        { label: 'Menit', val: countdown.minutes },
                        { label: 'Detik', val: countdown.seconds },
                      ].map((box) => (
                        <div
                          key={box.label}
                          className="bg-amber-50/80 border border-amber-200 rounded-xl py-2.5 px-1"
                        >
                          <div className="font-mono text-lg font-extrabold text-amber-950">
                            {String(box.val).padStart(2, '0')}
                          </div>
                          <div className="text-[10px] font-bold uppercase text-amber-800/80">
                            {box.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {c.unlockAt && (
                      <div className="text-[11px] font-mono text-zinc-400">
                        Terbuka otomatis:{' '}
                        {new Date(c.unlockAt).toLocaleString('id-ID', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </div>
                    )}

                    <div className="pt-2 border-t border-dashed border-zinc-200">
                      <button
                        type="button"
                        onClick={(e) => {
                          spawnHearts(e, activeCapsuleOrder.theme, 16);
                          setSimulatedUnlockedSlugs((prev) => ({
                            ...prev,
                            [activeCapsuleOrder.slug]: true,
                          }));
                          showToast('Kapsul Anniversary terbuka! Tap foto Polaroid untuk membaliknya');
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>Simulasi Waktu Tiba (Buka Sekarang)</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div
                      className={`${
                        isNight
                          ? 'bg-[#282463] border-indigo-400/40 text-indigo-100'
                          : 'bg-white border-zinc-200 text-zinc-800'
                      } border rounded-2xl p-4 font-sans-clean text-sm leading-relaxed space-y-2`}
                    >
                      <p>{c.body}</p>
                      <p className="font-sans text-xs font-bold opacity-75 pt-2">
                        — {activeCapsuleOrder.senderName}
                      </p>
                    </div>

                    {activeModalCardKey === 'special' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-bold px-1">
                          <span className="inline-flex items-center gap-1.5">
                            <Camera className="w-3.5 h-3.5" />
                            <span>3-Grid Polaroid Strip ({activeTpl.name})</span>
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              spawnHearts(e, activeCapsuleOrder.theme, 10);
                              setPolaroidFlipped((f) => !f);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] underline cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>{polaroidFlipped ? 'Lihat Strip Depan' : 'Balik Strip 3D'}</span>
                          </button>
                        </div>

                        <div
                          onClick={(e) => {
                            spawnHearts(e, activeCapsuleOrder.theme, 12);
                            setPolaroidFlipped((f) => !f);
                          }}
                          onMouseEnter={triggerHoverGlitter}
                          className="polaroid-3d-scene w-full max-w-[270px] mx-auto h-[440px] cursor-pointer select-none"
                        >
                          <div className={`polaroid-3d-inner ${polaroidFlipped ? 'is-flipped' : ''}`}>
                            {/* Front Face: 3-Grid Vertical Photobooth Polaroid Strip */}
                            <div
                              className={`polaroid-face ${activeTpl.frameBg} ${activeTpl.frameBorder} border-2 rounded-2xl p-3 pb-3.5 shadow-lg flex flex-col justify-between`}
                            >
                              <div className="flex items-center justify-between text-[9px] font-mono opacity-75 px-0.5">
                                <span className={activeTpl.subTextColor}>
                                  KAPSUL.ID • {activeCapsuleOrder.senderName.toUpperCase()} &{' '}
                                  {activeCapsuleOrder.recipientName.toUpperCase()}
                                </span>
                                <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                              </div>

                              <div className="grid grid-cols-1 gap-2 my-1.5">
                                {polaroidPhotos.map((photoSrc, idx) => (
                                  <div
                                    key={idx}
                                    className="w-full h-[106px] rounded-lg overflow-hidden bg-white p-0.5 shadow-2xs"
                                  >
                                    <img
                                      src={photoSrc}
                                      alt={`${polaroidCaption} #${idx + 1}`}
                                      className="w-full h-full object-cover rounded-[6px]"
                                    />
                                  </div>
                                ))}
                              </div>

                              <div className="pt-1 flex items-center justify-between gap-2">
                                <span
                                  className={`font-editorial-serif font-bold text-xs truncate ${activeTpl.textColor}`}
                                >
                                  {polaroidCaption}
                                </span>
                                <span className="shrink-0 inline-flex items-center gap-1 text-[9px] font-mono bg-white/85 text-zinc-700 px-2 py-0.5 rounded-full">
                                  <RefreshCw className="w-2.5 h-2.5" />
                                  <span>Flip</span>
                                </span>
                              </div>
                            </div>

                            {/* Back Face: Secret Handwritten Note */}
                            <div
                              className={`polaroid-face polaroid-back rounded-2xl p-6 shadow-lg border-2 flex flex-col justify-between text-center ${activeTpl.frameBg} ${activeTpl.frameBorder} ${activeTpl.textColor}`}
                            >
                              <div className="flex items-center justify-between text-[10px] font-mono opacity-75">
                                <span>SECRET NOTE • POLAROID BACK</span>
                                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                              </div>

                              <div className="my-auto px-1 space-y-3">
                                <p className="font-editorial-serif italic text-sm sm:text-base font-semibold leading-relaxed">
                                  “{polaroidBackNote}”
                                </p>
                                <div className="text-xs font-bold opacity-85">
                                  — {activeCapsuleOrder.senderName}
                                </div>
                              </div>

                              <div className="text-[10px] font-mono opacity-70">
                                Tap lagi untuk kembali ke strip foto
                              </div>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={downloadingPolaroid}
                          onClick={(e) => {
                            spawnHearts(e, activeCapsuleOrder.theme, 12);
                            handleDownloadPrintablePolaroid(
                              activeCapsuleOrder,
                              polaroidPhotos,
                              polaroidCaption,
                              templateKey
                            );
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs shadow-xs cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-amber-300" />
                          <span>
                            {downloadingPolaroid
                              ? 'Menyiapkan File Cetak...'
                              : 'Download Polaroid (Siap Cetak PNG)'}
                          </span>
                        </button>

                        {c.unlockAt && simulatedUnlockedSlugs[activeCapsuleOrder.slug] && (
                          <button
                            type="button"
                            onClick={() => {
                              setPolaroidFlipped(false);
                              setSimulatedUnlockedSlugs((prev) => ({
                                ...prev,
                                [activeCapsuleOrder.slug]: false,
                              }));
                            }}
                            className="w-full py-2 rounded-xl border border-zinc-300/80 bg-white/80 text-zinc-700 text-[11px] font-semibold cursor-pointer"
                          >
                            Kunci Kembali (Uji Tampilan Countdown)
                          </button>
                        )}
                      </div>
                    )}
                  </>
                )}

                {activeModalCardKey === 'kangen' && (
                  <div className="space-y-3">
                    <div
                      className={`bg-white border-2 ${
                        isPinkCapsule ? 'border-pink-300' : 'border-amber-300'
                      } rounded-2xl p-3.5 flex items-center justify-between gap-3`}
                    >
                      <div className="min-w-0">
                        <div
                          className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                            isPinkCapsule ? 'text-pink-600' : 'text-amber-700'
                          }`}
                        >
                          <Music className="w-3 h-3" />
                          <span>Lagu Spesial</span>
                        </div>
                        <div className="text-xs font-extrabold text-zinc-900 truncate mt-0.5">
                          {activeCapsuleOrder.songTitle}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => spawnHearts(e, activeCapsuleOrder.theme, 12)}
                        className={`px-3 py-1.5 rounded-full ${
                          isPinkCapsule ? 'bg-pink-500 text-white' : 'bg-amber-400 text-zinc-900'
                        } font-bold text-xs shrink-0 cursor-pointer`}
                      >
                        Putar
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => spawnHearts(e, activeCapsuleOrder.theme, 18)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                      <span>Kirim Pelukan Virtual ke {activeCapsuleOrder.senderName}</span>
                    </button>
                  </div>
                )}

                {activeModalCardKey === 'capek' && (
                  <div
                    className={`bg-white border-2 ${
                      isPinkCapsule ? 'border-pink-300' : 'border-amber-300'
                    } rounded-2xl p-4 space-y-3 text-center`}
                  >
                    <div className="flex justify-between text-xs font-bold">
                      <span className="inline-flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                        <span>Baterai Semangat</span>
                      </span>
                      <span>{capsuleEnergy}%</span>
                    </div>
                    <div className="w-full h-3.5 bg-zinc-100 rounded-full overflow-hidden p-0.5 border border-zinc-300">
                      <div
                        style={{ width: `${capsuleEnergy}%` }}
                        className={`h-full ${
                          isPinkCapsule
                            ? 'bg-gradient-to-r from-pink-400 to-rose-500'
                            : 'bg-gradient-to-r from-amber-300 to-emerald-400'
                        } rounded-full transition-all duration-300`}
                      />
                    </div>
                    {capsuleEnergy >= 100 ? (
                      <div className="pt-2 space-y-2">
                        <div
                          onClick={(e) => spawnHearts(e, activeCapsuleOrder.theme, 14)}
                          className="w-24 h-24 mx-auto animate-float-soft cursor-pointer"
                        >
                          <CapsuleMascot theme={activeCapsuleOrder.theme} mood="love" />
                        </div>
                        <p className="font-sans-clean text-xs font-semibold">
                          "Energi 100% penuh! {activeCapsuleOrder.senderName} selalu bangga sama kamu"
                        </p>
                        <button
                          type="button"
                          onClick={() => setCapsuleEnergy(40)}
                          className="text-[11px] underline opacity-75 cursor-pointer"
                        >
                          Isi ulang lagi
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          spawnHearts(e, activeCapsuleOrder.theme, 7);
                          setCapsuleEnergy((v) => Math.min(100, v + 30));
                        }}
                        className={`w-full py-2.5 rounded-2xl ${
                          isPinkCapsule ? 'bg-pink-500 text-white' : 'bg-amber-400 text-zinc-900'
                        } font-extrabold text-xs cursor-pointer`}
                      >
                        {isPinkCapsule
                          ? 'Tap Kepala Idol buat Recharge (+30%)'
                          : 'Tap Kepala Nailong buat Recharge (+30%)'}
                      </button>
                    )}
                  </div>
                )}

                {activeModalCardKey === 'lapar' && (
                  <div
                    className={`bg-white border-2 ${
                      isPinkCapsule ? 'border-pink-300' : 'border-amber-300'
                    } rounded-2xl p-4 space-y-3`}
                  >
                    <label className="block text-xs font-bold">
                      Tulis makanan / jajanan yang lagi kamu pengen:
                    </label>
                    <input
                      type="text"
                      value={capsuleCustomFood}
                      onChange={(e) => setCapsuleCustomFood(e.target.value)}
                      placeholder="Contoh: Seblak, Ramen, Boba, Matcha..."
                      className="w-full rounded-xl bg-zinc-50 border border-zinc-300 focus:border-zinc-900 focus:bg-white focus:outline-none px-3.5 py-2 text-xs font-semibold text-zinc-900"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        spawnHearts(e, activeCapsuleOrder.theme, 12);
                        const msg = isPinkCapsule
                          ? `Bestie!! Aku lagi pengen ${chosenFood} nih, ayo gas hangout/jajan! Saranghae bestie terbaikku 💖🎤`
                          : `Aku mau makan ${chosenFood} maaciww sayang lopyu banyak-banyak`;
                        showToast(`Membuka WhatsApp (${activeCapsuleOrder.waNumber})`);
                        window.open(
                          `https://wa.me/${activeCapsuleOrder.waNumber}?text=${encodeURIComponent(msg)}`,
                          '_blank',
                          'noopener,noreferrer'
                        );
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-zinc-900 text-white font-bold text-xs cursor-pointer"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      <span>Klaim Kupon & Kirim WA ke {activeCapsuleOrder.senderName}</span>
                    </button>
                  </div>
                )}

                {activeModalCardKey === 'malam' && (
                  <div className="bg-[#282463] border border-indigo-400/50 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-100">
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                      <span>Mesin Penghancur Overthinking</span>
                    </div>
                    <textarea
                      rows={3}
                      value={capsuleWorryText}
                      onChange={(e) => setCapsuleWorryText(e.target.value)}
                      placeholder="Tumpahin pikiran berisik malam ini di sini..."
                      className="w-full rounded-xl bg-[#1E1B4B] border border-indigo-400/50 focus:border-pink-400 focus:outline-none p-3 text-xs text-indigo-50 placeholder:text-indigo-300/50 resize-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleDestroyWorry(activeCapsuleOrder.senderName, activeCapsuleOrder.theme)
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-indigo-500 text-white font-bold text-xs cursor-pointer"
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>Hancurkan & Lepaskan ke Langit Malam</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* ==================== WORRY SHREDDER: DESTROY -> 3D QUOTE OVERLAY ==================== */}
      {shredderFx && (
        <div
          style={{ perspective: '1100px' }}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-zinc-950/65 backdrop-blur-xs px-4"
        >
          {shredderFx.stage === 'destroy' ? (
            <div className="flex flex-col items-center text-center transform scale-110 transition-transform duration-300">
              <div className="text-[100px] sm:text-[130px] leading-none drop-shadow-[0_0_30px_rgba(251,146,60,0.9)] select-none">
                💥
              </div>
              <div className="mt-2 bg-amber-400 text-indigo-950 border-2 border-white px-5 py-1.5 rounded-full text-sm font-black uppercase shadow-lg">
                DESTROYED!!
              </div>
              <p className="mt-2 max-w-xs text-xs font-sans-clean text-white/90 line-through truncate">
                "{shredderFx.text}"
              </p>
            </div>
          ) : (
            <div
              className={`animate-3d-quote-card ${
                shredderFx.theme === 'sahabat'
                  ? 'bg-[#FFF5F9] border-[#EC4899]'
                  : 'bg-[#FFFDF5] border-[#FACC15]'
              } text-zinc-900 border-4 rounded-3xl px-7 py-6 max-w-xs text-center shadow-2xl`}
            >
              <div className="w-20 h-20 mx-auto mb-2 animate-float-soft">
                <CapsuleMascot theme={shredderFx.theme} mood="love" />
              </div>
              <div className="text-2xl font-black text-rose-600">I am here for u ❤️</div>
              <p className="text-xs font-semibold text-zinc-700 mt-2 leading-relaxed">
                Semua pikiran berisikmu udah dihancurkan. Tidur yang nyenyak ya, {shredderFx.senderName} selalu
                ada buat kamu
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}