'use client';
import CapsuleMascot from './mascot';
import { CARD_KEYS, DEFAULT_CARDS } from './model';
import { TimeLockBadge } from './special-card';
import { countdown } from '@/lib/anniversary';

import type { CapsuleController } from './use-capsule-controller';
type Props = Pick<
  CapsuleController,
  | 'demo'
  | 'step'
  | 'activeCapsuleOrder'
  | 'capsuleTokens'
  | 'capsuleUnlocked'
  | 'pinError'
  | 'isPinkCapsule'
  | 'capsulePinInput'
  | 'handlePressCapsulePin'
  | 'capsuleOpenedIds'
  | 'setCapsuleOpenedIds'
  | 'setCapsuleEnergy'
  | 'setCapsuleCustomFood'
  | 'setCapsuleWorryText'
  | 'setActiveModalCardKey'
  | 'showToast'
  | 'audioRef'
  | 'setOrdersDB'
  | 'setCapsuleUnlocked'
  | 'setCapsulePinInput'
  | 'spawnHearts'
  | 'setHeroWiggle'
  | 'setCapsuleQuoteIdx'
  | 'heroWiggle'
  | 'capsuleQuoteIdx'
  | 'cardBadgeStyles'
  | 'handleStartEnvelope'
  | 'capsule'
>;
export default function Recipient({
  demo,
  step,
  activeCapsuleOrder,
  capsuleTokens,
  capsuleUnlocked,
  pinError,
  isPinkCapsule,
  capsulePinInput,
  handlePressCapsulePin,
  capsuleOpenedIds,
  setCapsuleOpenedIds,
  setCapsuleEnergy,
  setCapsuleCustomFood,
  setCapsuleWorryText,
  setActiveModalCardKey,
  showToast,
  audioRef,
  setOrdersDB,
  setCapsuleUnlocked,
  setCapsulePinInput,
  spawnHearts,
  setHeroWiggle,
  setCapsuleQuoteIdx,
  heroWiggle,
  capsuleQuoteIdx,
  cardBadgeStyles,
  handleStartEnvelope,
  capsule,
}: Props) {
  return (
    <>
      {step === 'capsule' && activeCapsuleOrder && (
        <section aria-label={`Kapsul untuk ${activeCapsuleOrder.recipientName}`}>
          {!capsuleUnlocked ? (
            /* PIN Lock Gate */
            <div className="flex items-center justify-center text-center">
              <div
                style={{
                  backgroundColor: capsuleTokens.cardSoft,
                  borderColor: capsuleTokens.border,
                }}
                className="w-full max-w-sm md:max-w-3xl border-2 rounded-[2rem] p-5 sm:p-8 shadow-md md:grid md:grid-cols-2 md:items-center md:gap-10"
              >
                <div className="min-w-0">
                  <div className="w-24 h-24 md:w-40 md:h-40 mx-auto mb-2 animate-float-soft">
                    <CapsuleMascot
                      theme={activeCapsuleOrder.theme}
                      mood={pinError ? 'angry' : 'normal'}
                    />
                  </div>
                  <span
                    style={{
                      backgroundColor: '#FFFFFF',
                      color: capsuleTokens.textSub,
                      borderColor: capsuleTokens.borderSoft,
                    }}
                    className="inline-block px-3 py-1 rounded-full text-[11px] font-bold border mb-2"
                  >
                    {isPinkCapsule ? '🎤 K-Pop Bestie Capsule' : '🦖 Kapsul Waktu Nailong'}
                  </span>
                  <h1
                    style={{ color: capsuleTokens.textMain }}
                    className="text-xl md:text-3xl font-extrabold break-words"
                  >
                    Untuk {activeCapsuleOrder.recipientName}
                  </h1>
                  <p
                    style={{ color: capsuleTokens.textSub }}
                    className="text-sm mt-2 leading-relaxed break-words"
                  >
                    Dari {activeCapsuleOrder.senderName}. Masukkan PIN rahasia dari pengirim.
                  </p>
                </div>
                <div className="min-w-0">
                  {demo && (
                    <p
                      style={{ color: capsuleTokens.textSub }}
                      className="text-xs font-medium mt-4 md:mt-0"
                    >
                      Kapsul demo · PIN demo:{' '}
                      <strong className="font-mono tracking-widest">
                        {activeCapsuleOrder.pin}
                      </strong>
                    </p>
                  )}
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

                  <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-[260px] mx-auto">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => handlePressCapsulePin(k)}
                        style={{
                          borderColor: capsuleTokens.borderSoft,
                          color: capsuleTokens.textMain,
                        }}
                        className="h-12 sm:h-14 rounded-2xl bg-white hover:opacity-90 border-2 font-mono text-base font-bold active:scale-[0.98] cursor-pointer"
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Unlocked Capsule Dashboard */
            <div className="space-y-5 lg:space-y-7">
              {/* Top Bar */}
              <div
                className="flex flex-wrap items-center gap-3 text-xs"
                role="group"
                aria-label="Kontrol kapsul"
              >
                <span
                  style={{
                    borderColor: capsuleTokens.borderSoft,
                    color: capsuleTokens.textMain,
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 bg-white border-2 px-3 py-2 rounded-full font-bold"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {capsuleOpenedIds.length} / {CARD_KEYS.length} Kapsul Terbuka
                </span>
                <div className="flex items-center gap-2">
                  {capsuleOpenedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setCapsuleOpenedIds([]);
                        setCapsuleEnergy(40);
                        setCapsuleCustomFood('');
                        setCapsuleWorryText('');
                        setActiveModalCardKey(null);
                        showToast('Progres kartu direset.');
                      }}
                      className="min-h-11 rounded-full border-2 bg-white px-3 py-2 font-bold cursor-pointer"
                    >
                      ↻ Reset kartu
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      audioRef.current?.pause();
                      if (capsule) setOrdersDB([capsule]);
                      setCapsuleUnlocked(false);
                      setCapsulePinInput('');
                    }}
                    style={{
                      backgroundColor: capsuleTokens.accent,
                      borderColor: capsuleTokens.border,
                      color: isPinkCapsule ? '#FFFFFF' : capsuleTokens.textMain,
                    }}
                    className="min-h-11 px-3 py-2 rounded-full border-2 font-bold text-xs cursor-pointer"
                  >
                    🔒 Kunci
                  </button>
                </div>
              </div>

              {/* Interactive Companion Hero Banner */}
              <div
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
                className="cursor-pointer select-none border-2 rounded-3xl p-4 sm:p-6 lg:p-8 flex items-center gap-4 sm:gap-6 lg:gap-8"
              >
                <div
                  className={`w-16 h-16 sm:w-24 sm:h-24 lg:w-36 lg:h-36 shrink-0 animate-float-soft transition-transform ${
                    heroWiggle ? 'scale-110 -rotate-6' : ''
                  }`}
                >
                  <CapsuleMascot theme={activeCapsuleOrder.theme} mood="normal" />
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    style={{ color: capsuleTokens.textSub }}
                    className="inline-block bg-white/95 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold mb-1"
                  >
                    ✨ TAP KARAKTER BUAT QUOTE
                  </span>
                  <h2
                    style={{
                      color: isPinkCapsule ? '#FFFFFF' : capsuleTokens.textMain,
                    }}
                    className="text-lg sm:text-2xl lg:text-3xl font-extrabold leading-snug break-words"
                  >
                    Hai {activeCapsuleOrder.recipientName}, dari {activeCapsuleOrder.senderName}{' '}
                    {isPinkCapsule ? '💖' : '💛'}
                  </h2>
                  <div
                    style={{ color: capsuleTokens.textMain }}
                    className="mt-3 max-w-2xl bg-white/95 rounded-2xl rounded-tl-sm px-3 py-2 sm:px-4 sm:py-3 text-sm font-semibold break-words"
                  >
                    {capsuleTokens.quotes[capsuleQuoteIdx % capsuleTokens.quotes.length]}
                  </div>
                </div>
              </div>

              {/* 6 Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
                {CARD_KEYS.map((k) => {
                  const c = activeCapsuleOrder.cards[k] || DEFAULT_CARDS[k];
                  const st = cardBadgeStyles[k];
                  const opened = capsuleOpenedIds.includes(k);

                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => handleStartEnvelope(k)}
                      style={{ borderColor: capsuleTokens.borderSoft }}
                      className="min-w-0 text-left cursor-pointer bg-white hover:shadow-md active:scale-[0.99] rounded-3xl p-5 lg:p-6 border-2 transition flex flex-col justify-between relative overflow-hidden"
                    >
                      <div
                        style={{
                          backgroundColor: opened ? '#34D399' : capsuleTokens.accent,
                        }}
                        className="absolute top-0 left-0 right-0 h-1.5"
                      />
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 pt-1">
                          <span
                            style={{
                              backgroundColor: st.pill,
                              color: st.text,
                            }}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                          >
                            {st.emoji} {c.tag}
                          </span>
                          <span
                            className={`text-[11px] font-bold ${
                              opened ? 'text-emerald-600' : 'text-rose-500'
                            }`}
                          >
                            {opened ? '✓ Dibuka' : '● Baru'}
                          </span>
                          {k === 'special' && <TimeLockBadge unlockAt={c.unlockAt} />}
                        </div>
                        <h3
                          style={{ color: capsuleTokens.textMain }}
                          className="font-bold text-base leading-snug break-words"
                        >
                          {c.title}
                        </h3>
                        <p className="text-sm text-zinc-600 mt-2 line-clamp-2 leading-relaxed break-words">
                          {k === 'special' && countdown(c.unlockAt, Date.now()).locked
                            ? 'Surat dan foto rahasia menunggu tanggal spesialmu.'
                            : c.body}
                        </p>
                      </div>
                      <div
                        style={{ color: capsuleTokens.textSub }}
                        className="mt-5 pt-3 border-t border-dashed border-zinc-200 flex flex-wrap gap-2 items-center justify-between text-xs font-bold break-words"
                      >
                        <span>Dari {activeCapsuleOrder.senderName}</span>
                        <span>Buka Amplop →</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}
    </>
  );
}
