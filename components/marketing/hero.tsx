'use client';
import Price from '../ui/price';
import { Moon, Mail, Heart, Lock, ArrowRight } from '../ui/icons';
import CapsuleMascot from '../capsule/mascot';
import type { MarketingSectionProps as Props } from './types';

export default function Hero({
  isDark,
  triggerHoverGlitter,
  navigateTo,
  goToOrderWithTheme,
  handleStartEnvelope,
}: Props) {
  return (
    <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center">
      {/* Section 1 Love Animation: Cupid Arrow Shooting Heart */}
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none hidden sm:flex items-center justify-center w-24 h-24 rounded-3xl backdrop-blur-md border absolute top-14 right-4 md:right-8 ${
          isDark
            ? 'bg-rose-950/30 border-rose-500/25 shadow-[0_8px_32px_rgba(244,63,94,0.15)]'
            : 'bg-white/55 border-white/85 shadow-[0_8px_32px_rgba(244,63,94,0.1)]'
        }`}
      >
        <svg viewBox="0 0 80 80" className="w-16 h-16 overflow-visible" fill="none">
          {/* Target Heart */}
          <g className="animate-pierced-heart" style={{ transformOrigin: '42px 38px' }}>
            <path
              d="M42 54 C42 54 24 42.5 24 31.5 C24 25.5 28.8 21.5 34.5 21.5 C38 21.5 40.8 23.4 42 25.8 C43.2 23.4 46 21.5 49.5 21.5 C55.2 21.5 60 25.5 60 31.5 C60 42.5 42 54 42 54 Z"
              fill={isDark ? '#FB7185' : '#F43F5E'}
              fillOpacity="0.82"
            />
          </g>
          {/* Shooting Cupid Arrow */}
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
            {/* Arrowhead */}
            <path
              d="M57 15 L66 14 L65 23"
              stroke={isDark ? '#FDE68A' : '#E11D48'}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Feather Fletching */}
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
        Enam amplop digital yang hanya bisa dibuka dengan PIN kalian berdua—saat ia rindu, lelah,
        atau terjaga tengah malam.
      </p>

      {/* Minimal Action Pair */}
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

      <div className="mt-5 text-xs flex flex-wrap items-center justify-center gap-2">
        <span>Sekali bayar</span> <Price /> <span>· Tautan aktif selamanya</span>
      </div>
      {/* Interactive Tactile Artifact Showcase */}
      <div className="mt-14 sm:mt-16 max-w-xl mx-auto relative">
        <div
          className={`hidden sm:flex items-center gap-1.5 absolute -top-3.5 -left-4 z-20 px-3 py-1 rounded-full border text-[11px] font-semibold shadow-xs -rotate-3 ${
            isDark
              ? 'bg-rose-950/90 border-rose-800/80 text-rose-200'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <Mail className="w-3 h-3" />
          <span>Lagi Kangen</span>
        </div>
        <div
          className={`hidden sm:flex items-center gap-1.5 absolute -bottom-3.5 -right-4 z-20 px-3 py-1 rounded-full border text-[11px] font-semibold shadow-xs rotate-3 ${
            isDark
              ? 'bg-indigo-950/90 border-indigo-800/80 text-indigo-200'
              : 'bg-indigo-50 border-indigo-200 text-indigo-900'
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
          <div className="bg-gradient-to-br from-[#FFFDF5] via-[#FFF9E6] to-[#FFFBEB] border border-[#FCD34D] rounded-[1.5rem] p-4 sm:p-8 text-left relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-6">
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

            {/* Interactive Mini Envelope Strip */}
            <div className="mt-7 pt-5 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2 text-xs text-amber-950 font-semibold">
                <Mail className="w-3.5 h-3.5 shrink-0 text-amber-700" />
                <span>Ketuk untuk merasakan animasi amplop 3D</span>
              </div>
              <button
                type="button"
                onMouseEnter={triggerHoverGlitter}
                onClick={() => {
                  handleStartEnvelope('kangen');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-11 px-4 py-2 rounded-xl bg-[#3E2723] hover:opacity-95 text-[#FFFDF5] text-xs font-semibold shadow-xs cursor-pointer"
              >
                <span>Buka Amplop 3D</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
