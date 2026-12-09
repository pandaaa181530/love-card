'use client';
import Price from '../ui/price';
import { Sparkles, Heart, ArrowRight, Star } from '../ui/icons';
import CapsuleMascot from '../capsule/mascot';
import type { MarketingSectionProps as Props } from './types';

export default function Themes({
  isDark,
  triggerHoverGlitter,
  navigateTo,
  goToOrderWithTheme,
  handleStartEnvelope,
}: Props) {
  return (
    <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
      {/* Section 4 Love Animation: Sparkling Beating Heart */}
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
        {/* <div>
          <span
            className={`theme-promo inline-flex max-w-full flex-wrap items-center justify-center gap-2 text-xs font-medium border px-3.5 py-1 rounded-full max-[400px]:flex-col max-[400px]:gap-2.5 max-[400px]:rounded-2xl max-[400px]:px-4 max-[400px]:py-3 ${
              isDark
                ? 'text-zinc-300 bg-zinc-900/90 border-zinc-800'
                : 'text-zinc-600 bg-white/95 border-zinc-200/80 shadow-2xs'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 shrink-0 text-rose-400" />
              Sekali bayar
            </span>
            <Price />
            <span>
              <span aria-hidden="true" className="max-[400px]:hidden">
                ·{' '}
              </span>
              Promo Terbatas
            </span>
          </span>
        </div> */}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div
          onMouseEnter={triggerHoverGlitter}
          onClick={() => goToOrderWithTheme('pasangan')}
          role="link"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter') goToOrderWithTheme('pasangan');
          }}
          className={`group cursor-pointer border rounded-3xl p-6 sm:p-7 transition-all flex flex-col justify-between gap-8 ${
            isDark
              ? 'bg-gradient-to-br from-zinc-900/95 to-amber-950/20 border-zinc-800 hover:border-amber-400/50 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)]'
              : 'bg-gradient-to-br from-[#FFFDF7] to-[#FEF9E7]/70 border-amber-200/65 hover:border-amber-300 shadow-[0_10px_30px_-12px_rgba(24,24,27,0.06)]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                isDark ? 'text-amber-200 bg-amber-400/15' : 'text-amber-950 bg-amber-100/80'
              }`}
            >
              <Heart
                className={`w-3 h-3 ${
                  isDark ? 'fill-amber-300 text-amber-300' : 'fill-amber-900 text-amber-900'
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
                isDark ? 'bg-zinc-950/80 border-zinc-800' : 'bg-white/95 border-amber-200/60'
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
          role="link"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter') goToOrderWithTheme('sahabat');
          }}
          className={`group cursor-pointer border rounded-3xl p-6 sm:p-7 transition-all flex flex-col justify-between gap-8 ${
            isDark
              ? 'bg-gradient-to-br from-zinc-900/95 to-rose-950/25 border-zinc-800 hover:border-rose-400/50 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)]'
              : 'bg-gradient-to-br from-[#FFF9FB] to-[#FCE7F3]/65 border-rose-200/65 hover:border-rose-300 shadow-[0_10px_30px_-12px_rgba(24,24,27,0.06)]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                isDark ? 'text-rose-200 bg-rose-400/15' : 'text-pink-950 bg-pink-100/80'
              }`}
            >
              <Star
                className={`w-3 h-3 ${
                  isDark ? 'fill-rose-300 text-rose-300' : 'fill-pink-900 text-pink-900'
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
                isDark ? 'bg-zinc-950/80 border-zinc-800' : 'bg-white/95 border-rose-200/60'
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
  );
}
