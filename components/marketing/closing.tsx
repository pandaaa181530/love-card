'use client';
import { Sparkles, Heart, ArrowRight } from '../ui/icons';
import type { MarketingSectionProps as Props } from './types';

export default function Closing({
  isDark,
  triggerHoverGlitter,
  navigateTo,
  goToOrderWithTheme,
  handleStartEnvelope,
}: Props) {
  return (
    <section className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-24 sm:pt-14 sm:pb-28">
      {/* Section 5 Love Animation: Radiating Heartbeat Ripple */}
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
  );
}
