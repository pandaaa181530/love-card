'use client';
import { useState } from 'react';
import { Moon, Mail, Heart, Send, Ticket, ArrowRight, Flame } from '../ui/icons';
import type { MarketingSectionProps as Props } from './types';

export default function Moments({
  isDark,
  triggerHoverGlitter,
  navigateTo,
  goToOrderWithTheme,
  handleStartEnvelope,
}: Props) {
  const [landingMomentTab, setLandingMomentTab] = useState<'envelope' | 'treat' | 'midnight'>(
    'envelope',
  );
  return (
    <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      {/* Section 3 Love Animation: Floating Love Letter Badge */}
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
                className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-[#71717A]'}`}
              >
                Setiap amplop menunggu ketukan tangannya—tutup amplop terbuka dalam ruang 3D, kertas
                surat meluncur keluar, dan lagumu langsung menemani.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleStartEnvelope('kangen');
                }}
                className={`inline-flex items-center gap-1.5 text-xs font-bold pt-1 cursor-pointer ${
                  isDark ? 'text-rose-300 hover:text-rose-200' : 'text-rose-700 hover:text-rose-900'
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
                className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-[#71717A]'}`}
              >
                Saat ia lagi lapar atau bad mood, ia cukup mengetik makanan yang diinginkan lalu
                menekan satu tombol—kupon langsung terkirim ke chat WA-mu.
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
                  isDark ? 'bg-indigo-400/15 text-indigo-300' : 'bg-indigo-100/80 text-indigo-900'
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
                className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-[#71717A]'}`}
              >
                Ruang privat jam 2 pagi untuk menumpahkan pikiran berisik. Begitu dilepas,
                tulisannya meledak hilang dan berubah menjadi kartu afirmasi hangat darimu.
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
  );
}
