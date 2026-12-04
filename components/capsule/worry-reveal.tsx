'use client';
import CapsuleMascot from './mascot';

import type { CapsuleController } from './use-capsule-controller';
type Props = Pick<CapsuleController, 'shredderFx'>;
export default function WorryReveal({ shredderFx }: Props) {
  return (
    <>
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
                DESTROYED!! 💥
              </div>
              <p className="mt-2 max-w-xs text-xs font-serif italic text-white/90 line-through truncate">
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
                Semua pikiran berisikmu udah dihancurkan. Tidur yang nyenyak ya,{' '}
                {shredderFx.senderName} selalu ada buat kamu{' '}
                {shredderFx.theme === 'sahabat' ? '💖' : '💛'}
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
