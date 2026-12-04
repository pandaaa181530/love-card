import { memo } from 'react';
import { Heart } from '../ui/icons';
export default memo(function Ambient({ isDark }: { isDark: boolean }) {
  return (
    <>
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
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      >
        {/* Frosted Glass Pill Left-Top */}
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

        {/* Frosted Glass Circle Right-Top */}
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

        {/* Large Soft Beating Heart Aura Behind Hero */}
        <div className="absolute top-36 left-1/2 -translate-x-1/2 opacity-40">
          <Heart
            className={`w-72 h-72 sm:w-96 sm:h-96 animate-bg-heartbeat-slow ${
              isDark ? 'text-rose-500/10 fill-rose-500/5' : 'text-rose-200/55 fill-rose-100/40'
            }`}
          />
        </div>
      </div>
    </>
  );
});
