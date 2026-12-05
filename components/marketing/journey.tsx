'use client';
import { usePricing } from '../pricing-provider';
import { formatIDR } from '@/lib/pricing';
import { Heart, Send, PenTool, CreditCard } from '../ui/icons';
import type { MarketingSectionProps as Props } from './types';

export default function Journey({
  isDark,
  triggerHoverGlitter,
  navigateTo,
  goToOrderWithTheme,
  handleStartEnvelope,
}: Props) {
  const { pricing } = usePricing();
  return (
    <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      {/* Section 2 Love Animation: Orbiting Twin Hearts */}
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
              desc: `Selesaikan pembayaran ${formatIDR(pricing.price)} dan unggah bukti transfer dalam satu halaman.`,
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
  );
}
