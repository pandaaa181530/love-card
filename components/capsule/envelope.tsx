'use client';
import { DEFAULT_CARDS } from './model';

import type { CapsuleController } from './use-capsule-controller';
type Props = Pick<
  CapsuleController,
  'envelopeSeq' | 'activeCapsuleOrder' | 'setEnvelopeSeq' | 'isPinkCapsule' | 'handleUnfoldEnvelope'
>;
export default function Envelope({
  envelopeSeq,
  activeCapsuleOrder,
  setEnvelopeSeq,
  isPinkCapsule,
  handleUnfoldEnvelope,
}: Props) {
  return (
    <>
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
            const c =
              activeCapsuleOrder.cards[envelopeSeq.cardKey] || DEFAULT_CARDS[envelopeSeq.cardKey];
            const flapColor = isPinkCapsule ? '#F472B6' : '#FFD93D';
            const bodyColor = isPinkCapsule ? '#FCE7F3' : '#FFF9E6';
            const backColor = isPinkCapsule ? '#F9A8D4' : '#FCD34D';
            const cavityColor = isPinkCapsule ? '#831843' : '#451A03';
            const strokeColor = isPinkCapsule ? '#9D174D' : '#92400E';
            const seal = isPinkCapsule ? '💖' : '💛';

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
                  {/* Back & Inner Slot */}
                  <div
                    style={{
                      backgroundColor: backColor,
                      borderColor: strokeColor,
                    }}
                    className={`absolute inset-0 rounded-2xl border-2 shadow-2xl transition-opacity duration-300 ${
                      envelopeSeq.stage === 'zooming' ? 'opacity-15' : 'opacity-100'
                    }`}
                  >
                    <div
                      style={{ backgroundColor: cavityColor }}
                      className="mx-3 mt-2 h-16 rounded-t-xl opacity-35"
                    />
                  </div>

                  {/* Letter Paper Inside Envelope Slot */}
                  <div
                    style={{
                      borderColor: strokeColor,
                      transform:
                        envelopeSeq.stage === 'closed' ? 'translateY(34px) scale(0.84)' : undefined,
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
                      <span>{seal}</span>
                    </div>
                    <div className="my-auto text-center">
                      <div className="font-bold text-xs sm:text-sm text-zinc-900 line-clamp-2">
                        {c.title}
                      </div>
                      <div className="mt-2 space-y-1.5 opacity-45">
                        <div className="h-1.5 bg-zinc-300 rounded-full w-4/5 mx-auto" />
                        <div className="h-1.5 bg-zinc-300 rounded-full w-3/5 mx-auto" />
                      </div>
                    </div>
                    <div className="text-[10px] font-semibold text-zinc-400 text-center">
                      Membuka surat...
                    </div>
                  </div>

                  {/* Front Pocket */}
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

                  {/* Top 3D Flap */}
                  <div
                    style={{
                      transformOrigin: 'top center',
                      transform:
                        envelopeSeq.stage === 'closed' ? 'rotateX(0deg)' : 'rotateX(180deg)',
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
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-11 h-11 rounded-full bg-white border-2 shadow-md flex items-center justify-center text-lg animate-pulse ${
                        envelopeSeq.stage === 'closed' ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {seal}
                    </div>
                  </div>
                </div>

                {envelopeSeq.stage === 'closed' && (
                  <button
                    type="button"
                    onClick={handleUnfoldEnvelope}
                    style={{ borderColor: strokeColor }}
                    className="mt-6 px-4 py-1.5 rounded-full bg-white border-2 text-xs font-extrabold text-zinc-900 shadow-lg animate-bounce cursor-pointer"
                  >
                    ✉️ Tap amplop untuk membuka
                  </button>
                )}
              </>
            );
          })()}
        </div>
      )}
    </>
  );
}
