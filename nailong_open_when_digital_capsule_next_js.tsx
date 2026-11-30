'use client';

import React, { useState, useEffect, useRef } from 'react';

/**
 * ============================================================================
 * CARA SETUP DI PROJECT NEXT.JS (APP ROUTER + TAILWIND CSS):
 * 1. Simpan file ini sebagai `app/page.tsx`.
 * 2. Taruh file MP3 lagu kamu di folder:
 *    `public/audio/bergema-sampai-selamanya.mp3`
 *    (Jika belum ditaruh, tersedia juga tombol pilih file MP3 & kotak musik).
 * 3. Tambahkan font 'Nunito' & 'Lora' di `app/layout.tsx` (opsional, sudah ada
 *    fallback font sistem yang rapi).
 * ============================================================================
 */

type NailongMood = 'happy' | 'guard' | 'angry' | 'love' | 'sleepy' | 'hungry' | 'cool' | 'lovedoll';
type CapsuleCategory = 'kangen' | 'semangat' | 'lapar' | 'spesial';
type InteractiveType =
  | 'hug-and-audio'
  | 'energy-tapper'
  | 'gacha-voucher'
  | 'breathing-guide'
  | 'pinky-promise'
  | 'grand-finale';

interface GachaOption {
  title: string;
  desc: string;
  emoji: string;
}

interface CapsuleItem {
  id: string;
  category: CapsuleCategory;
  tag: string;
  title: string;
  subtitle: string;
  mood: NailongMood;
  accentBg: string;
  badgeColor: string;
  dateLabel: string;
  letter: string[];
  interactiveType: InteractiveType;
  isNightTheme?: boolean;
  isTimeLocked?: boolean;
}

interface PersistedState {
  unlockedGate: boolean;
  openedIds: string[];
  energyLevel: number;
  voucherRedeemed: boolean;
  voucherTimestamp: string | null;
  pinkyPromised: boolean;
  anniversaryPreviewUnlocked: boolean;
  selectedGacha: GachaOption;
  customCravingInput: string;
}

interface FloatingHeart {
  id: number;
  emoji: string;
  x: number;
  y: number;
  delay: number;
}

interface ToastItem {
  id: number;
  message: string;
  icon: string;
}

/* ============================================================================
   1. STATIC DATA & CONFIGURATION
   ============================================================================ */
const CORRECT_PIN = '181530';
const STORAGE_KEY = 'nailong_nextjs_capsule_v1';
const DEFAULT_MP3_PATH = '/audio/bergema-sampai-selamanya.mp3';
const WA_TARGET_NUMBER = '6282266317015';

const NAILONG_QUOTES: string[] = [
  '"Jangan lupa minum air putih hari ini ya, biar nggak lemes kayak dino kehabisan baterai! 💧"',
  '"Kata Mas, senyum kamu itu favoritnya dia nomor satu sedunia. Rawr~ 💛"',
  '"Kalau hari ini berat, istirahat sebentar nggak apa-apa kok. Nailong temenin di sini! 🦖"',
  '"Psst... ada kupon traktiran tersembunyi di kartu Lagi Lapar lho! 🍔✨"',
  '"Kamu udah hebat banget hari ini. Sini Nailong kasih pelukan virtual! 🤗"',
];

const GACHA_OPTIONS: GachaOption[] = [
  { title: 'Ice Chocolate + Toast Hangat', desc: 'Cocok buat naikin mood instan sambil ngobrol santai.', emoji: '🍫🍞' },
  { title: 'Night Ride Keliling Kota', desc: 'Angin malam, musik pelan, dan mampir beli cemilan pinggir jalan.', emoji: '🛵🌃' },
  { title: 'Bebas Pilih Makan Tanpa Debat', desc: 'Kamu yang tunjuk tempatnya, aku yang nyetir & bayarin!', emoji: '🍜👑' },
  { title: 'Coffee Date & Foto Photobooth', desc: 'Ngopi sore lucu terus cetak foto berdua buat disimpan di dompet.', emoji: '☕📸' },
  { title: 'Movie Marathon + Camilan Lengkap', desc: 'Pilih film favorit kamu, aku siapin bantal & jajanannya.', emoji: '🎬🍿' },
];

const CAPSULES: CapsuleItem[] = [
  {
    id: 'kangen',
    category: 'kangen',
    tag: 'Lagi Kangen',
    title: 'Buka saat kamu lagi kangen',
    subtitle: 'Ada pelukan virtual & lagu kesayangan buat kamu.',
    mood: 'love',
    accentBg: 'bg-rose-50',
    badgeColor: 'bg-rose-100 text-rose-900',
    dateLabel: 'Kapan pun jarak terasa jauh',
    letter: [
      'Hai sayang,',
      'Kalau kamu lagi buka kapsul ini, berarti hari ini rasa kangennya lagi numpuk ya? Maaf ya kalau di jam-jam sibuk aku belum bisa langsung ada di sebelah kamu.',
      'Tarik napas pelan, dengerin lagu di bawah ini, dan inget kalau di ujung hari nanti, kamu selalu jadi rumah yang paling aku tuju.',
    ],
    interactiveType: 'hug-and-audio',
  },
  {
    id: 'capek',
    category: 'semangat',
    tag: 'Butuh Semangat',
    title: 'Buka saat lagi capek kuliah / kerja',
    subtitle: 'Isi ulang baterai energi kamu bareng Nailong.',
    mood: 'happy',
    accentBg: 'bg-amber-50',
    badgeColor: 'bg-amber-200/80 text-amber-950',
    dateLabel: 'Mode Recharge Energi',
    letter: [
      'Semangat terus ya, orang hebatku!',
      'Aku tahu beberapa hari ini jadwal kamu padat banget dan pikiran kamu pasti lagi penuh. Nggak apa-apa kalau sekarang ngerasa lelah—kamu manusia, bukan robot.',
      'Nggak usah buru-buru nyelesein semuanya sekaligus. Satu langkah kecil hari ini aja udah cukup bikin aku bangga sama kamu.',
    ],
    interactiveType: 'energy-tapper',
  },
  {
    id: 'lapar',
    category: 'lapar',
    tag: 'Lagi Lapar / Bad Mood',
    title: 'Buka saat lagi bad mood atau lapar',
    subtitle: 'Putar Gacha Ide Kencan & klaim kupon traktiran!',
    mood: 'hungry',
    accentBg: 'bg-orange-50',
    badgeColor: 'bg-orange-200/80 text-orange-950',
    dateLabel: 'Darurat Perut Keroncongan',
    letter: [
      'Peringatan Darurat dari Nailong!',
      'Bad mood itu 80% obatnya adalah makanan enak dan jalan-jalan sebentar biar pikiran segar lagi. Jangan dipendem sendirian ya.',
      'Coba putar mesin Gacha atau tulis keinginan kamu di bawah ini, terus langsung klaim kuponnya biar Mas langsung meluncur!',
    ],
    interactiveType: 'gacha-voucher',
  },
  {
    id: 'tidur',
    category: 'semangat',
    tag: 'Butuh Semangat',
    title: 'Buka saat susah tidur tengah malam',
    subtitle: 'Panduan napas tenang & pengantar tidur hangat.',
    mood: 'sleepy',
    accentBg: 'bg-indigo-50',
    badgeColor: 'bg-indigo-100 text-indigo-950',
    dateLabel: '00:00 — Mode Malam Tenang',
    letter: [
      'Ssst... udah malam, waktunya istirahat.',
      'Taruh dulu semua kekhawatiran tentang besok di luar pintu kamar ya. Hari ini sudah selesai, dan kamu sudah melewati semuanya dengan baik.',
      'Ikuti lingkaran napas di bawah ini pelan-pelan sampai mata kamu terasa berat. Selamat tidur sayang, mimpi indah.',
    ],
    interactiveType: 'breathing-guide',
    isNightTheme: true,
  },
  {
    id: 'debat',
    category: 'kangen',
    tag: 'Lagi Kangen',
    title: 'Buka saat kita habis beda pendapat',
    subtitle: 'Pengingat kecil kalau kita selalu ada di tim yang sama.',
    mood: 'love',
    accentBg: 'bg-amber-50',
    badgeColor: 'bg-rose-100 text-rose-900',
    dateLabel: 'Gencatan Senjata 🤍',
    letter: [
      'Sayang, dengerin aku sebentar ya...',
      'Kadang ego atau capek bikin nada bicara kita sama-sama tinggi. Tapi satu hal yang nggak pernah berubah: aku jauh lebih sayang kamu daripada rasa ingin menang argumen.',
      'Yuk turunkan ego pelan-pelan, tarik napas, dan baikan lagi. Aku selalu di pihak kamu.',
    ],
    interactiveType: 'pinky-promise',
  },
  {
    id: 'anniversary',
    category: 'spesial',
    tag: 'Spesial',
    title: 'Buka saat Anniversary / Hari Spesial',
    subtitle: 'Kapsul waktu terkunci khusus untuk momen spesial kita.',
    mood: 'cool',
    accentBg: 'bg-yellow-50',
    badgeColor: 'bg-amber-300 text-amber-950',
    dateLabel: 'Kapsul Utama • Time-Locked',
    isTimeLocked: true,
    letter: [
      'Selamat Hari Spesial Kita, Sayang! 🎉💛',
      'Terima kasih sudah bertahan, bertumbuh, ketawa bareng, dan saling nemenin sejauh ini. Setiap hari sama kamu selalu jadi bagian favorit dalam hidup aku.',
      'Semoga ke depannya masih banyak tempat baru yang kita datangi, makanan enak yang kita coba, dan mimpi-mimpi yang kita wujudkan berdua. I love you!',
    ],
    interactiveType: 'grand-finale',
  },
];

/* ============================================================================
   2. CUSTOM SVG NAILONG MASCOT COMPONENT
   ============================================================================ */
function NailongMascot({
  mood = 'happy',
  className = 'w-full h-full',
}: {
  mood?: NailongMood;
  className?: string;
}) {
  if (mood === 'lovedoll') {
    return (
      <svg viewBox="0 0 104 102" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="52" cy="54" r="42" fill="#FFE4E6" opacity="0.65" />
        <circle cx="52" cy="54" r="33" fill="#FEF08A" opacity="0.55" />

        {/* Twinkling Sparkles */}
        <path
          className="animate-pulse"
          d="M20 19 L21.8 24.2 L27 26 L21.8 27.8 L20 33 L18.2 27.8 L13 26 L18.2 24.2 Z"
          fill="#FACC15"
          stroke="#92400E"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          className="animate-pulse"
          d="M84 17 L85.6 21.8 L90.5 23.5 L85.6 25.2 L84 30 L82.4 25.2 L77.5 23.5 L82.4 21.8 Z"
          fill="#FB7185"
          stroke="#92400E"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          className="animate-pulse"
          d="M86 51 L87.2 54.5 L90.8 55.8 L87.2 57.1 L86 60.6 L84.8 57.1 L81.2 55.8 L84.8 54.5 Z"
          fill="#FACC15"
          stroke="#92400E"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Mini Hearts */}
        <path
          d="M16 47 C16 44 20 44 20 47 C20 44 24 44 24 47 C24 50.5 20 53.5 20 53.5 C20 53.5 16 50.5 16 47 Z"
          fill="#FB7185"
        />
        <path
          d="M77 38 C77 35.5 80 35.5 80 38 C80 35.5 83 35.5 83 38 C83 40.8 80 43.2 80 43.2 C80 43.2 77 40.8 77 38 Z"
          fill="#F43F5E"
        />

        {/* Tail & Spikes */}
        <path
          d="M24 73 Q12 69 15 61 Q20 63 27 65"
          fill="#FFD93D"
          stroke="#3E2723"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M46 22 L52 13 L58 22" fill="#F59E0B" stroke="#3E2723" strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M34 26 L37 18 L43 23" fill="#F59E0B" stroke="#3E2723" strokeWidth="2.3" strokeLinejoin="round" />

        {/* Body */}
        <path
          d="M30 43 C30 27 40 21 52 21 C64 21 74 27 74 43 C74 50 71 54 75 62 C79 71 75 86 52 86 C29 86 25 71 29 62 C33 54 30 50 30 43 Z"
          fill="#FFD93D"
          stroke="#3E2723"
          strokeWidth="2.6"
        />

        {/* Happy Curved Eyes & Rosy Cheeks */}
        <path d="M36 42 Q41.5 35.5 47 42" stroke="#3E2723" strokeWidth="2.9" strokeLinecap="round" fill="none" />
        <path d="M57 42 Q62.5 35.5 68 42" stroke="#3E2723" strokeWidth="2.9" strokeLinecap="round" fill="none" />
        <ellipse cx="35" cy="47.5" rx="5.2" ry="3.2" fill="#FB7185" opacity="0.88" />
        <ellipse cx="69" cy="47.5" rx="5.2" ry="3.2" fill="#FB7185" opacity="0.88" />
        <path d="M47 48 Q52 54.5 57 48 Z" fill="#FB7185" stroke="#3E2723" strokeWidth="2" strokeLinejoin="round" />

        {/* Big Beating Pink Plush Heart */}
        <g className="animate-pulse">
          <path
            d="M52 81 C52 81 35 69.5 35 59.5 C35 53.5 40 50 45.5 50 C48.8 50 51 51.8 52 54 C53 51.8 55.2 50 58.5 50 C64 50 69 53.5 69 59.5 C69 69.5 52 81 52 81 Z"
            fill="#FB7185"
            stroke="#3E2723"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M40.5 56.5 Q42.5 53.5 45.5 54" stroke="#FFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        </g>

        {/* Hugging Arms & Feet */}
        <path
          d="M30 57 Q34 65 42 64 Q44 60 36 53"
          fill="#FFD93D"
          stroke="#3E2723"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M74 57 Q70 65 62 64 Q60 60 68 53"
          fill="#FFD93D"
          stroke="#3E2723"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="40" cy="87" rx="7" ry="4.5" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.4" />
        <ellipse cx="64" cy="87" rx="7" ry="4.5" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 104 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 72 Q12 68 15 60 Q20 62 27 64" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M46 23 L52 14 L58 23" fill="#F59E0B" stroke="#3E2723" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M34 27 L37 19 L43 24" fill="#F59E0B" stroke="#3E2723" strokeWidth="2.3" strokeLinejoin="round" />
      <path
        d="M30 44 C30 28 40 22 52 22 C64 22 74 28 74 44 C74 51 71 55 75 63 C79 72 75 86 52 86 C29 86 25 72 29 63 C33 55 30 51 30 44 Z"
        fill="#FFD93D"
        stroke="#3E2723"
        strokeWidth="2.6"
      />
      <ellipse cx="52" cy="70" rx="14" ry="12" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
      <path d="M45 66 Q52 68 59 66" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" />
      <path d="M44 72 Q52 74 60 72" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" />
      <path d="M31 58 Q22 54 25 48 Q29 47 34 53" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M73 58 Q82 52 79 46 Q75 45 70 53" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="40" cy="87" rx="7" ry="4.5" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.4" />
      <ellipse cx="64" cy="87" rx="7" ry="4.5" fill="#FFD93D" stroke="#3E2723" strokeWidth="2.4" />
      <ellipse cx="36" cy="49" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.75" />
      <ellipse cx="68" cy="49" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.75" />

      {mood === 'guard' && (
        <>
          <circle cx="42" cy="44" r="3.8" fill="#3E2723" />
          <circle cx="43.2" cy="42.8" r="1.3" fill="#FFF" />
          <circle cx="62" cy="44" r="3.8" fill="#3E2723" />
          <circle cx="63.2" cy="42.8" r="1.3" fill="#FFF" />
          <path d="M48 51 Q52 55 56 51" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="80" cy="66" r="6" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
          <circle cx="80" cy="66" r="2" fill="#FFFDF5" />
          <path d="M80 72 L80 84 M80 79 L85 79 M80 83 L84 83" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {mood === 'angry' && (
        <>
          <path d="M36 37 L47 42 M68 37 L57 42" stroke="#3E2723" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M38 45 Q42 42 46 45 M58 45 Q62 42 66 45" stroke="#3E2723" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M46 55 Q52 48 58 55" stroke="#3E2723" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </>
      )}

      {mood === 'love' && (
        <>
          <path d="M37 44 Q42 38 47 44" stroke="#3E2723" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M57 44 Q62 38 67 44" stroke="#3E2723" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M47 50 Q52 57 57 50 Z" fill="#FB7185" stroke="#3E2723" strokeWidth="2" />
          <path d="M22 26 C22 22 27 22 27 26 C27 22 32 22 32 26 C32 30 27 34 27 34 C27 34 22 30 22 26 Z" fill="#FB7185" />
          <path d="M74 22 C74 19 78 19 78 22 C78 19 82 19 82 22 C82 25 78 28 78 28 C78 28 74 25 74 22 Z" fill="#FB7185" />
        </>
      )}

      {mood === 'sleepy' && (
        <>
          <path d="M38 45 Q42 48 46 45" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M58 45 Q62 48 66 45" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="52" cy="52" r="2.8" fill="#FB7185" stroke="#3E2723" strokeWidth="1.8" />
          <path d="M36 25 Q52 8 74 22 L66 28 Z" fill="#818CF8" stroke="#3E2723" strokeWidth="2" />
          <circle cx="76" cy="22" r="3.5" fill="#FFF" stroke="#3E2723" strokeWidth="1.8" />
          <text x="74" y="38" fontSize="10" fontWeight="900" fill="#6366F1">
            zZ
          </text>
        </>
      )}

      {mood === 'hungry' && (
        <>
          <circle cx="42" cy="44" r="4.2" fill="#3E2723" />
          <circle cx="40.8" cy="42.5" r="1.6" fill="#FFF" />
          <circle cx="62" cy="44" r="4.2" fill="#3E2723" />
          <circle cx="60.8" cy="42.5" r="1.6" fill="#FFF" />
          <path d="M46 50 Q52 58 58 50" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" fill="#FB7185" />
          <rect x="72" y="58" width="14" height="18" rx="3" fill="#FDE68A" stroke="#3E2723" strokeWidth="2" />
          <line x1="79" y1="51" x2="79" y2="58" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="76" cy="72" r="1.5" fill="#3E2723" />
          <circle cx="81" cy="72" r="1.5" fill="#3E2723" />
        </>
      )}

      {mood === 'cool' && (
        <>
          <rect x="33" y="39" width="16" height="9" rx="3" fill="#3E2723" />
          <rect x="55" y="39" width="16" height="9" rx="3" fill="#3E2723" />
          <line x1="49" y1="42" x2="55" y2="42" stroke="#3E2723" strokeWidth="2.5" />
          <line x1="36" y1="41" x2="41" y2="46" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="58" y1="41" x2="63" y2="46" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M47 52 Q53 56 58 51" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M42 22 L45 14 L52 20 L59 14 L62 22 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
        </>
      )}

      {mood === 'happy' && (
        <>
          <circle cx="42" cy="44" r="3.8" fill="#3E2723" />
          <circle cx="43.2" cy="42.8" r="1.3" fill="#FFF" />
          <circle cx="62" cy="44" r="3.8" fill="#3E2723" />
          <circle cx="63.2" cy="42.8" r="1.3" fill="#FFF" />
          <path d="M47 50 Q52 56 57 50" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M80 38 L84 34 M83 43 L88 42" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/* ============================================================================
   3. MAIN NEXT.JS PAGE COMPONENT
   ============================================================================ */
export default function NailongCapsulePage() {
  const [mounted, setMounted] = useState(false);

  // Persisted User State
  const [appState, setAppState] = useState<PersistedState>({
    unlockedGate: false,
    openedIds: [],
    energyLevel: 30,
    voucherRedeemed: false,
    voucherTimestamp: null,
    pinkyPromised: false,
    anniversaryPreviewUnlocked: false,
    selectedGacha: GACHA_OPTIONS[0],
    customCravingInput: '',
  });

  // UI Ephemeral State
  const [currentPin, setCurrentPin] = useState('');
  const [pinErrorShake, setPinErrorShake] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | CapsuleCategory>('all');
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [heroWiggle, setHeroWiggle] = useState(false);
  const [patWiggle, setPatWiggle] = useState(false);
  const [selectedCapsuleId, setSelectedCapsuleId] = useState<string | null>(null);

  // Floating Hearts & Toasts
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  // Fullscreen Big Heart -> "I Love U" Overlay
  const [loveSplashStage, setLoveSplashStage] = useState<'idle' | 'heart' | 'text'>('idle');

  // Native MP3 Audio Player State
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [audioSrc, setAudioSrc] = useState<string>(DEFAULT_MP3_PATH);
  const [songLabel, setSongLabel] = useState<string>('Nadhif Basalamah — Bergema Sampai Selamanya');
  const [isPlayingMp3, setIsPlayingMp3] = useState(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [mp3MissingWarning, setMp3MissingWarning] = useState(false);

  // Load persisted state from localStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setAppState((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Helper to update & persist state
  const updatePersisted = (updater: (prev: PersistedState) => PersistedState) => {
    setAppState((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  /* -------------------- TOAST & FLOATING HEARTS -------------------- */
  const showToast = (message: string, icon = '🦖') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, icon }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const spawnFloatingHearts = (e?: React.MouseEvent, count = 8) => {
    const emojis = ['💛', '💖', '🦖', '✨', '🥰'];
    const baseX = e?.clientX ?? (typeof window !== 'undefined' ? window.innerWidth / 2 : 200);
    const baseY = e?.clientY ?? (typeof window !== 'undefined' ? window.innerHeight / 2 : 300);

    const newHearts: FloatingHeart[] = Array.from({ length: count }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      emoji: emojis[i % emojis.length],
      x: baseX + (Math.random() - 0.5) * 140,
      y: baseY + (Math.random() - 0.5) * 30,
      delay: i * 0.06,
    }));

    setHearts((prev) => [...prev, ...newHearts]);
    setTimeout(() => {
      const ids = new Set(newHearts.map((h) => h.id));
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 1500);
  };

  /* -------------------- PASSCODE GATE HANDLERS -------------------- */
  const handlePressPin = (digit: string) => {
    if (currentPin.length >= CORRECT_PIN.length) return;
    const nextPin = currentPin + digit;
    setCurrentPin(nextPin);

    if (nextPin.length === CORRECT_PIN.length) {
      if (nextPin === CORRECT_PIN) {
        showToast('PIN Benar! Selamat datang di Kapsul Nailong 💛', '🔓');
        setTimeout(() => {
          updatePersisted((prev) => ({ ...prev, unlockedGate: true }));
        }, 280);
      } else {
        setPinErrorShake(true);
        showToast(`Ups, PIN salah! Coba ketik ${CORRECT_PIN} ya 🦖`, '🔒');
        setTimeout(() => {
          setPinErrorShake(false);
          setCurrentPin('');
        }, 1200);
      }
    }
  };

  const handleLockGate = () => {
    stopMp3Playback();
    setSelectedCapsuleId(null);
    setCurrentPin('');
    updatePersisted((prev) => ({ ...prev, unlockedGate: false }));
  };

  const handleResetProgress = () => {
    stopMp3Playback();
    setSelectedCapsuleId(null);
    const fresh: PersistedState = {
      unlockedGate: true,
      openedIds: [],
      energyLevel: 30,
      voucherRedeemed: false,
      voucherTimestamp: null,
      pinkyPromised: false,
      anniversaryPreviewUnlocked: false,
      selectedGacha: GACHA_OPTIONS[0],
      customCravingInput: '',
    };
    setAppState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
    showToast('Semua kapsul berhasil di-reset ke kondisi awal!', '↻');
  };

  /* -------------------- MP3 AUDIO PLAYER HANDLERS -------------------- */
  const stopMp3Playback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlayingMp3(false);
  };

  const toggleMp3Playback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlayingMp3) {
      audio.pause();
      setIsPlayingMp3(false);
      return;
    }

    try {
      await audio.play();
      setIsPlayingMp3(true);
      setMp3MissingWarning(false);
    } catch {
      setIsPlayingMp3(false);
      setMp3MissingWarning(true);
      showToast('File MP3 belum ada di public/audio/. Klik "Pilih MP3" untuk tes langsung!', '📂');
    }
  };

  const handleSelectLocalMp3 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !audioRef.current) return;

    const objectUrl = URL.createObjectURL(file);
    setAudioSrc(objectUrl);
    setSongLabel(file.name.replace(/\.mp3$/i, ''));
    setMp3MissingWarning(false);
    setAudioCurrentTime(0);

    setTimeout(async () => {
      try {
        await audioRef.current?.play();
        setIsPlayingMp3(true);
        showToast('Lagu MP3 berhasil dimuat & diputar! 🎵', '💛');
      } catch {
        setIsPlayingMp3(false);
      }
    }, 80);
  };

  const handleSeekMp3 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setAudioCurrentTime(val);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
    }
  };

  const formatTime = (sec: number) => {
    if (!sec || Number.isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  /* -------------------- CAPSULE INTERACTION HANDLERS -------------------- */
  const openCapsule = (capsule: CapsuleItem) => {
    stopMp3Playback();
    const isLocked = capsule.isTimeLocked && !appState.anniversaryPreviewUnlocked;

    if (!isLocked && !appState.openedIds.includes(capsule.id)) {
      updatePersisted((prev) => ({
        ...prev,
        openedIds: [...prev.openedIds, capsule.id],
      }));
    }
    setSelectedCapsuleId(capsule.id);
  };

  const closeCapsule = () => {
    stopMp3Playback();
    setSelectedCapsuleId(null);
  };

  const handleTriggerBigHeartLove = (e: React.MouseEvent) => {
    spawnFloatingHearts(e, 16);
    setLoveSplashStage('heart');

    setTimeout(() => {
      setLoveSplashStage('text');
    }, 2000);

    setTimeout(() => {
      setLoveSplashStage('idle');
    }, 4500);
  };

  const handleTapHeadPat = (e: React.MouseEvent) => {
    spawnFloatingHearts(e, 6);
    setPatWiggle(false);
    setTimeout(() => setPatWiggle(true), 10);

    const nextLevel = Math.min(100, appState.energyLevel + 15);
    updatePersisted((prev) => ({ ...prev, energyLevel: nextLevel }));

    if (nextLevel >= 100) {
      spawnFloatingHearts(e, 18);
      showToast('Energi 100% PENUH! Boneka Nailong pose love muncul 💖', '🦖');
    }
  };

  const handleSpinGacha = () => {
    const pool = GACHA_OPTIONS.filter((g) => g.title !== appState.selectedGacha.title);
    const nextPick = pool[Math.floor(Math.random() * pool.length)] || GACHA_OPTIONS[0];
    updatePersisted((prev) => ({
      ...prev,
      selectedGacha: nextPick,
      customCravingInput: '',
    }));
  };

  const handleRedeemVoucher = (e: React.MouseEvent) => {
    spawnFloatingHearts(e, 12);

    const chosenFood = appState.customCravingInput.trim()
      ? appState.customCravingInput.trim()
      : appState.selectedGacha.title;

    if (!appState.voucherRedeemed) {
      const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      updatePersisted((prev) => ({
        ...prev,
        voucherRedeemed: true,
        voucherTimestamp: now,
      }));
    }

    const waMessage = `Aku mau makan ${chosenFood} maaciww sayang lopyu banyak-banyak`;
    const waUrl = `https://wa.me/${WA_TARGET_NUMBER}?text=${encodeURIComponent(waMessage)}`;

    showToast('Membuka WhatsApp Mas untuk kirim orderan... 💛', '💬');
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleTogglePinkyPromise = (e: React.MouseEvent) => {
    const nextVal = !appState.pinkyPromised;
    updatePersisted((prev) => ({ ...prev, pinkyPromised: nextVal }));
    if (nextVal) {
      spawnFloatingHearts(e, 12);
      showToast('Janji kelingking terkunci! Kita tim yang sama 🤙💛', '🥰');
    }
  };

  if (!mounted) {
    return <div className="min-h-screen bg-[#FFFDF5]" />;
  }

  const activeCapsule = CAPSULES.find((c) => c.id === selectedCapsuleId) || null;
  const filteredCapsules =
    activeFilter === 'all' ? CAPSULES : CAPSULES.filter((c) => c.category === activeFilter);

  return (
    <div
      className="min-h-screen text-[#3E2723] antialiased selection:bg-[#FFD93D] selection:text-[#3E2723]"
      style={{
        backgroundColor: '#FFFDF5',
        backgroundImage: 'radial-gradient(#FDE68A 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* Hidden Native HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="metadata"
        onTimeUpdate={(e) => setAudioCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
        onEnded={() => setIsPlayingMp3(false)}
        onError={() => {
          setIsPlayingMp3(false);
          setMp3MissingWarning(true);
        }}
      />

      {/* ==================== TOAST NOTIFICATIONS ==================== */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 w-[92%] max-w-md pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 bg-[#3E2723] text-[#FFFDF5] border-2 border-[#FFD93D] px-4 py-2.5 rounded-2xl shadow-lg text-xs sm:text-sm font-extrabold animate-bounce"
          >
            <span className="text-base">{t.icon}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* ==================== FLOATING HEARTS PARTICLES ==================== */}
      {hearts.map((h) => (
        <div
          key={h.id}
          className="fixed pointer-events-none z-[130] text-2xl select-none animate-bounce"
          style={{
            left: `${h.x}px`,
            top: `${h.y}px`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </div>
      ))}

      {/* ==================== FULLSCREEN BIG HEART -> "I LOVE U" OVERLAY ==================== */}
      {loveSplashStage !== 'idle' && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#3E2723]/75 backdrop-blur-sm pointer-events-none px-4">
          {loveSplashStage === 'heart' ? (
            <div className="flex flex-col items-center animate-ping">
              <div className="text-[110px] sm:text-[140px] leading-none drop-shadow-[0_12px_25px_rgba(251,113,133,0.75)] select-none">
                💖
              </div>
            </div>
          ) : (
            <div className="bg-[#FFFDF5]/95 border-4 border-[#FFD93D] rounded-3xl px-7 py-6 shadow-2xl max-w-xs sm:max-w-sm text-center transform scale-105 transition-all">
              <div className="w-24 h-24 mx-auto mb-2 animate-bounce">
                <NailongMascot mood="lovedoll" />
              </div>
              <div className="text-3xl sm:text-4xl font-black tracking-tight text-rose-500">
                I Love U 💛
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#3E2723] mt-2">
                Selalu dan selamanya, sayangku 🦖✨
              </p>
            </div>
          )}
        </div>
      )}

      {/* ==================== 1. PASSCODE GATE SCREEN ==================== */}
      {!appState.unlockedGate ? (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-sm bg-[#FFF9E6] border-2 border-[#92400E] rounded-3xl p-6 shadow-[0_6px_0_0_#92400E] text-center relative overflow-hidden">
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#FFD93D]/40 rounded-full" />
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#FFE4E6] rounded-full" />

            <div className="w-28 h-28 mx-auto mb-2 animate-bounce">
              <NailongMascot mood={pinErrorShake ? 'angry' : 'guard'} />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#FFD93D]/60 border border-[#92400E] text-[#3E2723] mb-2">
              🔒 RUANG RAHASIA KITA
            </span>
            <h1 className="text-xl font-black tracking-tight text-[#3E2723]">Kapsul Waktu Nailong</h1>
            <p className="text-xs text-[#92400E]/90 font-semibold mt-1">
              Masukkan 6-digit tanggal spesial kita buat buka kapsulnya ya!
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[11px] font-bold bg-white border border-amber-400 text-[#92400E] px-2.5 py-1 rounded-full">
                Hint PIN: <strong className="text-[#3E2723]">{CORRECT_PIN}</strong>
              </span>
            </div>

            {/* PIN Dots */}
            <div className={`flex justify-center gap-3.5 my-5 ${pinErrorShake ? 'animate-bounce' : ''}`}>
              {Array.from({ length: CORRECT_PIN.length }, (_, idx) => (
                <div
                  key={idx}
                  className={`w-4 h-4 rounded-full border-2 border-[#92400E] transition-all duration-200 ${
                    idx < currentPin.length ? 'bg-[#FFD93D] scale-125' : 'bg-white'
                  }`}
                />
              ))}
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-3 gap-2.5 max-w-[250px] mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handlePressPin(num)}
                  className="h-12 rounded-2xl bg-white border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] active:translate-y-0.5 font-black text-lg hover:bg-[#FFD93D]/30 transition cursor-pointer"
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCurrentPin('')}
                className="h-12 rounded-2xl bg-[#FFE4E6] border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] active:translate-y-0.5 font-extrabold text-xs text-rose-800 cursor-pointer"
              >
                C
              </button>
              <button
                type="button"
                onClick={() => handlePressPin('0')}
                className="h-12 rounded-2xl bg-white border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] active:translate-y-0.5 font-black text-lg hover:bg-[#FFD93D]/30 transition cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => setCurrentPin((p) => p.slice(0, -1))}
                className="h-12 rounded-2xl bg-[#FEF0C7] border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] active:translate-y-0.5 font-black text-base cursor-pointer"
              >
                ⌫
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* ==================== 2. MAIN CAPSULE DASHBOARD ==================== */
        <main className="max-w-2xl mx-auto px-4 pt-5 pb-16">
          {/* Top Bar */}
          <header className="flex items-center justify-between gap-2 mb-4">
            <div className="inline-flex items-center gap-2 bg-white border-2 border-[#92400E] px-3.5 py-1.5 rounded-full shadow-[0_2px_0_0_#92400E]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-[#92400E]" />
              <span className="text-xs font-extrabold tracking-tight">
                {appState.openedIds.length} / {CAPSULES.length} Kapsul Terbuka
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetProgress}
                className="text-xs font-bold bg-white hover:bg-[#FEF0C7] border-2 border-[#92400E] px-3 py-1.5 rounded-full shadow-[0_2px_0_0_#92400E] active:translate-y-0.5 cursor-pointer"
              >
                ↻ Reset
              </button>
              <button
                type="button"
                onClick={handleLockGate}
                className="text-xs font-bold bg-[#FFD93D] hover:bg-[#FACC15] border-2 border-[#92400E] px-3 py-1.5 rounded-full shadow-[0_2px_0_0_#92400E] active:translate-y-0.5 cursor-pointer"
              >
                🔒 Kunci
              </button>
            </div>
          </header>

          {/* Hero Nailong Companion Banner */}
          <section
            onClick={() => {
              setHeroWiggle(false);
              setTimeout(() => setHeroWiggle(true), 10);
              setQuoteIndex((prev) => (prev + 1) % NAILONG_QUOTES.length);
            }}
            className="cursor-pointer select-none bg-gradient-to-br from-[#FFD93D] via-[#FFE066] to-[#FDE047] border-2 border-[#92400E] rounded-3xl p-4 sm:p-5 shadow-[0_4px_0_0_#92400E] mb-6 relative overflow-hidden"
          >
            <div className="flex items-center gap-3.5 sm:gap-5">
              <div className={`w-24 h-24 sm:w-28 sm:h-28 shrink-0 transition-transform ${heroWiggle ? 'scale-110 -rotate-6' : ''}`}>
                <NailongMascot mood="happy" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-1 bg-white/90 border border-[#92400E] px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-[#92400E] mb-1.5">
                  <span>✨ TAP NAILONG BUAT QUOTE</span>
                </div>
                <h1 className="text-lg sm:text-xl font-black leading-snug text-[#3E2723]">
                  Hai Sayang, Selamat Datang di Kapsul Nailong 💛
                </h1>
                <div className="mt-2 bg-white/95 border border-[#92400E] rounded-2xl rounded-tl-sm px-3.5 py-2 text-xs sm:text-sm font-bold text-[#3E2723] shadow-sm">
                  {NAILONG_QUOTES[quoteIndex]}
                </div>
              </div>
            </div>
          </section>

          {/* Mood Category Filter Pills */}
          <nav aria-label="Filter mood kapsul" className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
            {[
              { key: 'all', label: `Semua (${CAPSULES.length})` },
              { key: 'kangen', label: '💌 Lagi Kangen' },
              { key: 'semangat', label: '⚡ Butuh Semangat' },
              { key: 'lapar', label: '🍔 Lagi Lapar / Bad Mood' },
              { key: 'spesial', label: '🎁 Spesial' },
            ].map((pill) => {
              const selected = activeFilter === pill.key;
              return (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setActiveFilter(pill.key as 'all' | CapsuleCategory)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-extrabold border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] active:translate-y-0.5 transition cursor-pointer ${
                    selected
                      ? 'bg-[#3E2723] text-[#FFFDF5]'
                      : 'bg-white text-[#3E2723] hover:bg-[#FFF9E6]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </nav>

          {/* Envelope Cards Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredCapsules.map((capsule) => {
              const isOpened = appState.openedIds.includes(capsule.id);
              const isLocked = capsule.isTimeLocked && !appState.anniversaryPreviewUnlocked;

              return (
                <article
                  key={capsule.id}
                  onClick={() => openCapsule(capsule)}
                  className="cursor-pointer group bg-white border-2 border-[#92400E] rounded-3xl p-4 shadow-[0_4px_0_0_#92400E] hover:bg-[#FFF9E6]/70 active:translate-y-0.5 transition-all flex flex-col justify-between relative overflow-hidden"
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1.5 ${
                      isLocked ? 'bg-amber-400' : isOpened ? 'bg-emerald-400' : 'bg-[#FFD93D]'
                    }`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 pt-1">
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full border border-[#92400E]/30 ${capsule.badgeColor}`}
                      >
                        {capsule.tag}
                      </span>

                      {isLocked ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-900 bg-amber-100 border border-amber-400 px-2.5 py-0.5 rounded-full">
                          🔒 Terkunci
                        </span>
                      ) : isOpened ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-900 bg-emerald-100 border border-emerald-400 px-2.5 py-0.5 rounded-full">
                          ✓ Sudah Dibuka
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-rose-900 bg-[#FFE4E6] border border-rose-300 px-2.5 py-0.5 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                          Belum Dibuka
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <div
                        className={`w-16 h-16 shrink-0 rounded-2xl ${capsule.accentBg} border border-[#92400E]/20 p-1 group-hover:scale-105 transition-transform`}
                      >
                        <NailongMascot mood={capsule.mood} />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-black text-base leading-snug text-[#3E2723] group-hover:text-amber-900">
                          {capsule.title}
                        </h2>
                        <p className="text-xs font-semibold text-[#92400E]/85 mt-1 line-clamp-2">
                          {capsule.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-dashed border-[#92400E]/25 flex items-center justify-between text-[11px] font-extrabold text-[#92400E]">
                    <span>{capsule.dateLabel}</span>
                    <span className="group-hover:translate-x-1 transition-transform">Buka Surat →</span>
                  </div>
                </article>
              );
            })}
          </section>

          <footer className="mt-10 text-center text-xs font-bold text-[#92400E]/80">
            Dibuat khusus dengan ☕ & 💛 — Next.js Kapsul Digital Nailong
          </footer>
        </main>
      )}

      {/* ==================== 3. CAPSULE LETTER MODAL SHEET ==================== */}
      {activeCapsule && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCapsule();
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#3E2723]/60 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#FFFDF5] border-t-2 sm:border-2 border-[#92400E] rounded-t-3xl sm:rounded-3xl shadow-2xl">
            {activeCapsule.isTimeLocked && !appState.anniversaryPreviewUnlocked ? (
              /* ---------- TIME-LOCKED VIEW ---------- */
              <div className="p-6 text-center">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={closeCapsule}
                    className="w-9 h-9 rounded-full bg-white border-2 border-[#92400E] font-black text-sm hover:bg-[#FEF0C7] cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
                <div className="w-28 h-28 mx-auto my-2 animate-bounce">
                  <NailongMascot mood="guard" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 border border-amber-400 text-amber-900 mb-2">
                  ⏳ TIME-LOCKED CAPSULE
                </span>
                <h3 className="text-xl font-black text-[#3E2723]">{activeCapsule.title}</h3>
                <p className="text-xs sm:text-sm font-semibold text-[#92400E] mt-2 max-w-sm mx-auto">
                  Eits, Nailong masih jagain gemboknya! Kapsul ini baru bisa dibuka otomatis tepat di hari Anniversary kita.
                </p>

                <div className="grid grid-cols-3 gap-2.5 max-w-xs mx-auto my-5">
                  {[
                    { val: '14', unit: 'Hari' },
                    { val: '08', unit: 'Jam' },
                    { val: '42', unit: 'Menit' },
                  ].map((box) => (
                    <div
                      key={box.unit}
                      className="bg-white border-2 border-[#92400E] rounded-2xl p-2.5 shadow-[0_2px_0_0_#92400E]"
                    >
                      <div className="text-xl font-black text-[#3E2723]">{box.val}</div>
                      <div className="text-[10px] font-extrabold text-[#92400E] uppercase">{box.unit}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-dashed border-[#92400E]/30">
                  <p className="text-[11px] font-bold text-[#92400E]/75 mb-2">Mode Simulasi UI/UX:</p>
                  <button
                    type="button"
                    onClick={() => {
                      updatePersisted((prev) => ({ ...prev, anniversaryPreviewUnlocked: true }));
                      spawnFloatingHearts(undefined, 14);
                      showToast('Kapsul Anniversary terbuka! Selamat membaca 💛', '🎉');
                    }}
                    className="px-4 py-2 rounded-full bg-[#FFD93D] border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] text-xs font-extrabold text-[#3E2723] cursor-pointer"
                  >
                    🔓 Preview Buka Kunci Sekarang
                  </button>
                </div>
              </div>
            ) : (
              /* ---------- OPENED LETTER VIEW ---------- */
              <div
                className={`p-5 sm:p-6 transition-colors ${
                  activeCapsule.isNightTheme ? 'bg-[#1E1B4B] text-indigo-50' : 'bg-[#FFFDF5] text-[#3E2723]'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-14 h-14 rounded-2xl border-2 p-1 shrink-0 ${
                        activeCapsule.isNightTheme
                          ? 'bg-indigo-950 border-indigo-400'
                          : activeCapsule.id === 'capek' && appState.energyLevel >= 100
                          ? 'bg-[#FFE4E6] border-[#92400E]'
                          : 'bg-[#FFD93D]/40 border-[#92400E]'
                      }`}
                    >
                      <NailongMascot
                        mood={
                          activeCapsule.id === 'capek' && appState.energyLevel >= 100
                            ? 'lovedoll'
                            : activeCapsule.mood
                        }
                      />
                    </div>
                    <div>
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          activeCapsule.isNightTheme
                            ? 'bg-indigo-800 text-indigo-200'
                            : activeCapsule.badgeColor
                        }`}
                      >
                        {activeCapsule.tag}
                      </span>
                      <h3 className="text-lg font-black leading-tight mt-1">{activeCapsule.title}</h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={closeCapsule}
                    className={`w-9 h-9 shrink-0 rounded-full border-2 font-black text-sm cursor-pointer ${
                      activeCapsule.isNightTheme
                        ? 'bg-indigo-900 border-indigo-400 text-white'
                        : 'bg-white border-[#92400E] text-[#3E2723]'
                    }`}
                  >
                    ✕
                  </button>
                </div>

                {/* Letter Body */}
                <div
                  className={`border-2 rounded-2xl p-4 sm:p-5 shadow-sm font-serif text-sm sm:text-[15px] leading-relaxed space-y-3 ${
                    activeCapsule.isNightTheme
                      ? 'bg-[#282463] border-indigo-400/50 text-indigo-100'
                      : 'bg-white border-[#92400E]/30 text-[#3E2723]'
                  }`}
                >
                  {activeCapsule.letter.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                  <div
                    className={`pt-2 font-sans text-xs font-extrabold ${
                      activeCapsule.isNightTheme ? 'text-indigo-300' : 'text-[#92400E]'
                    }`}
                  >
                    — Dari seseorang yang selalu sayang kamu 🦖💛
                  </div>
                </div>

                {/* Interactive Widget Section */}
                <div className="mt-5">
                  {/* 1. LAGI KANGEN: MP3 PLAYER + "Coba deh klik ini!" */}
                  {activeCapsule.interactiveType === 'hug-and-audio' && (
                    <div className="space-y-3.5">
                      <div className="bg-white border-2 border-[#92400E] rounded-2xl p-3.5 shadow-[0_2px_0_0_#92400E]">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={toggleMp3Playback}
                            className="w-11 h-11 rounded-full bg-[#FFD93D] hover:bg-[#FACC15] border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] flex items-center justify-center font-black text-base text-[#3E2723] shrink-0 cursor-pointer"
                            aria-label="Play atau pause lagu MP3"
                          >
                            {isPlayingMp3 ? '⏸' : '▶'}
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs sm:text-sm font-black text-[#3E2723] truncate">
                                🎵 {songLabel}
                              </span>
                              <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#FFF9E6] hover:bg-[#FFD93D]/50 border border-[#92400E] text-[10px] font-extrabold text-[#3E2723] cursor-pointer"
                              >
                                📂 Pilih MP3
                              </button>
                              <input
                                ref={fileInputRef}
                                type="file"
                                accept="audio/*"
                                onChange={handleSelectLocalMp3}
                                className="hidden"
                              />
                            </div>

                            {/* Seek Bar & Duration */}
                            <div className="mt-2 flex items-center gap-2">
                              <input
                                type="range"
                                min={0}
                                max={audioDuration || 100}
                                value={audioCurrentTime}
                                onChange={handleSeekMp3}
                                className="w-full accent-[#D97706] h-1.5 bg-[#FEF0C7] rounded-lg cursor-pointer"
                              />
                              <span className="text-[11px] font-extrabold text-[#92400E] tabular-nums shrink-0">
                                {formatTime(audioCurrentTime)} / {formatTime(audioDuration)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {mp3MissingWarning && (
                          <div className="mt-2.5 bg-amber-50 border border-amber-300 rounded-xl px-3 py-2 text-[11px] font-bold text-amber-900">
                            💡 Taruh file MP3 kamu di <code className="bg-white px-1 rounded">public/audio/bergema-sampai-selamanya.mp3</code> atau klik tombol <strong>📂 Pilih MP3</strong> di atas untuk langsung memutar file dari perangkatmu.
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={handleTriggerBigHeartLove}
                        className="w-full py-3.5 rounded-2xl bg-[#FB7185] hover:bg-rose-500 text-white border-2 border-[#92400E] shadow-[0_4px_0_0_#92400E] active:translate-y-0.5 font-black text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>✨ Coba deh klik ini!</span>
                      </button>
                    </div>
                  )}

                  {/* 2. CAPEK KULIAH / KERJA: ENERGY RECHARGE + NAILONG LOVE DOLL */}
                  {activeCapsule.interactiveType === 'energy-tapper' && (
                    <div className="bg-white border-2 border-[#92400E] rounded-2xl p-4 shadow-[0_2px_0_0_#92400E] text-center">
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                        <span>⚡ Baterai Semangat Kamu</span>
                        <span className={appState.energyLevel >= 100 ? 'text-rose-600' : 'text-amber-700'}>
                          {appState.energyLevel}%
                        </span>
                      </div>
                      <div className="w-full h-4 bg-[#FEF0C7] border-2 border-[#92400E] rounded-full overflow-hidden p-0.5">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            appState.energyLevel >= 100
                              ? 'bg-gradient-to-r from-[#FFD93D] via-amber-400 to-rose-400'
                              : 'bg-gradient-to-r from-[#FFD93D] to-emerald-400'
                          }`}
                          style={{ width: `${appState.energyLevel}%` }}
                        />
                      </div>

                      {appState.energyLevel >= 100 ? (
                        <div className="mt-4 bg-gradient-to-b from-[#FFF9E6] via-[#FFE4E6]/60 to-[#FFFDF5] border-2 border-[#92400E] rounded-2xl p-4">
                          <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-black bg-[#FFD93D] border border-[#92400E] text-[#3E2723]">
                            💖 FULL CHARGE • LOVE MODE UNLOCKED!
                          </span>

                          <div
                            onClick={(e) => spawnFloatingHearts(e, 12)}
                            className="w-32 h-32 mx-auto my-2 animate-bounce cursor-pointer"
                            title="Tap boneka Nailong buat tabur hati!"
                          >
                            <NailongMascot mood="lovedoll" />
                          </div>

                          <p className="font-serif italic text-xs sm:text-sm font-semibold text-[#3E2723] leading-relaxed">
                            &ldquo;Baterai kamu udah 100% penuh! Boneka Nailong ngasih pelukan hati spesial buat orang paling hebat kesayangan Mas. I love you so much! 💛🦖&rdquo;
                          </p>

                          <div className="mt-3.5 flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={(e) => spawnFloatingHearts(e, 14)}
                              className="flex-1 py-2.5 px-3 rounded-xl bg-[#FB7185] text-white border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] font-black text-xs sm:text-sm cursor-pointer"
                            >
                              🥰 Peluk Boneka Nailong
                            </button>
                            <button
                              type="button"
                              onClick={() => updatePersisted((prev) => ({ ...prev, energyLevel: 30 }))}
                              className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#FEF0C7] border-2 border-[#92400E] shadow-[0_2px_0_0_#92400E] font-extrabold text-xs text-[#92400E] cursor-pointer"
                            >
                              ↻ Ulang
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-3 flex flex-col items-center">
                          <div className={`w-20 h-20 transition-transform ${patWiggle ? 'scale-110 rotate-6' : ''}`}>
                            <NailongMascot mood="happy" />
                          </div>
                          <button
                            type="button"
                            onClick={handleTapHeadPat}
                            className="mt-2 w-full py-3 rounded-2xl bg-[#FFD93D] hover:bg-[#FACC15] border-2 border-[#92400E] shadow-[0_4px_0_0_#92400E] active:translate-y-0.5 font-black text-sm cursor-pointer"
                          >
                            🫳 Tap Kepala Nailong buat Recharge (+15%)
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 3. LAGI LAPAR / BAD MOOD: GACHA + CUSTOM INPUT + WHATSAPP REDIRECT */}
                  {activeCapsule.interactiveType === 'gacha-voucher' && (
                    <div className="space-y-3">
                      <div className="bg-white border-2 border-[#92400E] rounded-2xl p-4 shadow-[0_2px_0_0_#92400E]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-black uppercase tracking-wide text-amber-800">
                            🎰 Gacha Ide Kencan / Cemilan
                          </span>
                          <button
                            type="button"
                            onClick={handleSpinGacha}
                            className="text-xs font-extrabold bg-[#FFD93D] border border-[#92400E] px-3 py-1 rounded-full cursor-pointer"
                          >
                            🎲 Putar Lagi
                          </button>
                        </div>
                        <div className="bg-[#FFF9E6] border border-dashed border-[#92400E] rounded-xl p-3 flex items-center gap-3">
                          <div className="text-2xl">{appState.selectedGacha.emoji}</div>
                          <div>
                            <div className="font-black text-sm text-[#3E2723]">{appState.selectedGacha.title}</div>
                            <div className="text-xs font-semibold text-[#92400E]">{appState.selectedGacha.desc}</div>
                          </div>
                        </div>

                        {/* Custom Food / Craving Input */}
                        <div className="mt-3 pt-3 border-t border-dashed border-[#92400E]/25">
                          <label
                            htmlFor="custom-craving-input"
                            className="block text-[11px] font-extrabold text-[#92400E] mb-1.5"
                          >
                            ✍️ Atau tulis sendiri makanan / tempat yang lagi kamu pengen:
                          </label>
                          <div className="relative flex items-center">
                            <input
                              id="custom-craving-input"
                              type="text"
                              value={appState.customCravingInput}
                              onChange={(e) =>
                                updatePersisted((prev) => ({ ...prev, customCravingInput: e.target.value }))
                              }
                              placeholder="Contoh: Seblak ceker, Ramen, Sushi, Boba..."
                              className="w-full rounded-xl bg-[#FFFDF5] border-2 border-[#92400E]/60 focus:border-[#92400E] focus:bg-white focus:outline-none px-3 py-2 pr-8 text-xs sm:text-sm font-bold text-[#3E2723] placeholder:text-[#92400E]/45"
                            />
                            {appState.customCravingInput && (
                              <button
                                type="button"
                                onClick={() =>
                                  updatePersisted((prev) => ({ ...prev, customCravingInput: '' }))
                                }
                                className="absolute right-2.5 text-xs font-black text-[#92400E] hover:text-rose-600 cursor-pointer"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Voucher Ticket */}
                      <div className="bg-gradient-to-r from-[#FFD93D] to-amber-300 border-2 border-[#92400E] rounded-2xl p-4 shadow-[0_4px_0_0_#92400E]">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-black uppercase bg-white/80 px-2 py-0.5 rounded-full border border-[#92400E]">
                              Kupon Spesial #01
                            </span>
                            <h4 className="font-black text-base text-[#3E2723] mt-1">
                              Kupon Traktiran Anti-Bad Mood
                            </h4>
                            <p className="text-xs font-bold text-[#92400E]">
                              Pilihan saat ini:{' '}
                              <span className="underline text-[#3E2723]">
                                {appState.customCravingInput.trim() || appState.selectedGacha.title}
                              </span>
                            </p>
                          </div>
                          <div className="text-3xl">🎟️</div>
                        </div>

                        {appState.voucherRedeemed ? (
                          <div className="mt-3 space-y-2">
                            <div className="bg-emerald-100 border-2 border-emerald-700 text-emerald-950 rounded-xl px-3 py-2 text-xs font-extrabold text-center">
                              ✅ REDEEMED pada {appState.voucherTimestamp} — Pesanan diteruskan ke WhatsApp Mas! 🏍️💨
                            </div>
                            <button
                              type="button"
                              onClick={handleRedeemVoucher}
                              className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-[#92400E] font-black text-xs cursor-pointer"
                            >
                              💬 Buka Ulang Chat WhatsApp Mas
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={handleRedeemVoucher}
                            className="mt-3 w-full py-2.5 rounded-xl bg-[#3E2723] text-[#FFFDF5] font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <span>🎟️ Klaim Kupon & Kirim WA ke Mas</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* 4. SUSAH TIDUR: BREATHING GUIDE */}
                  {activeCapsule.interactiveType === 'breathing-guide' && (
                    <div className="bg-[#282463] border-2 border-indigo-400/50 rounded-2xl p-5 text-center">
                      <div className="relative w-28 h-28 mx-auto my-3 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full bg-indigo-400/30 border-2 border-indigo-300 animate-ping" />
                        <div className="relative z-10 text-xs font-extrabold text-indigo-100 leading-tight">
                          Tarik Napas
                          <br />
                          & Hembuskan
                        </div>
                      </div>
                      <p className="text-xs text-indigo-200/90 font-semibold mt-2">
                        Ikuti lingkaran cahaya perlahan selama 3–4 siklus ya sayang 🌙✨
                      </p>
                    </div>
                  )}

                  {/* 5. BEDA PENDAPAT: PINKY PROMISE */}
                  {activeCapsule.interactiveType === 'pinky-promise' && (
                    <div className="bg-white border-2 border-[#92400E] rounded-2xl p-4 shadow-[0_2px_0_0_#92400E] text-center">
                      <p className="text-xs font-bold text-[#92400E] mb-3">
                        Klik tombol di bawah buat tanda tangan janji kelingking baikan kita:
                      </p>
                      <button
                        type="button"
                        onClick={handleTogglePinkyPromise}
                        className={`w-full py-3 rounded-2xl border-2 border-[#92400E] shadow-[0_4px_0_0_#92400E] font-black text-sm cursor-pointer ${
                          appState.pinkyPromised
                            ? 'bg-emerald-500 text-white'
                            : 'bg-[#FFD93D] text-[#3E2723]'
                        }`}
                      >
                        {appState.pinkyPromised
                          ? '🤙 Janji Kelingking Terkunci! Kita Tim yang Sama 💛'
                          : '🤙 Janji Kelingking & Baikan'}
                      </button>
                    </div>
                  )}

                  {/* 6. ANNIVERSARY GRAND FINALE */}
                  {activeCapsule.interactiveType === 'grand-finale' && (
                    <div className="bg-gradient-to-br from-[#FFD93D]/50 to-[#FFE4E6]/60 border-2 border-[#92400E] rounded-2xl p-4 text-center">
                      <div className="w-24 h-24 mx-auto mb-2 animate-bounce">
                        <NailongMascot mood="lovedoll" />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => spawnFloatingHearts(e, 18)}
                        className="w-full py-3 rounded-2xl bg-[#FB7185] text-white border-2 border-[#92400E] shadow-[0_4px_0_0_#92400E] font-black text-sm cursor-pointer"
                      >
                        🎉 Rayakan Hari Spesial Kita!
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
