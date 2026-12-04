'use client';
import CapsuleMascot from './mascot';
import { CARD_KEYS, DEFAULT_CARDS } from './model';

import type { CapsuleController } from './use-capsule-controller';
type Props = Pick<
  CapsuleController,
  | 'step'
  | 'activeCapsuleOrder'
  | 'activeCapsuleSlug'
  | 'handleChangeCapsuleSlug'
  | 'ordersDB'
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
  step,
  activeCapsuleOrder,
  activeCapsuleSlug,
  handleChangeCapsuleSlug,
  ordersDB,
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
        <section>
          {/* URL Bar Switcher */}
          <div className="max-w-xl mx-auto mb-4 flex items-center justify-between gap-3 bg-white border border-[#E4E4E7] rounded-xl px-3.5 py-2">
            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              <span className="text-xs font-mono text-zinc-400">https://kapsul.id/</span>
              <select
                value={activeCapsuleSlug}
                onChange={(e) => handleChangeCapsuleSlug(e.target.value)}
                className="bg-transparent text-xs font-mono font-semibold text-zinc-900 focus:outline-none cursor-pointer"
              >
                {ordersDB.map((o) => (
                  <option key={o.id} value={o.slug}>
                    {o.slug}
                  </option>
                ))}
              </select>
            </div>
            <span
              className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                activeCapsuleOrder.status === 'published'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-800'
              }`}
            >
              {activeCapsuleOrder.status}
            </span>
          </div>

          {/* Main Capsule Viewport */}
          <div
            style={{ borderColor: capsuleTokens.borderSoft }}
            className="max-w-xl mx-auto rounded-[2rem] overflow-hidden shadow-xl border-2 transition-all duration-300"
          >
            {!capsuleUnlocked ? (
              /* PIN Lock Gate */
              <div
                style={{
                  backgroundColor: capsuleTokens.bg,
                  backgroundImage: `radial-gradient(${capsuleTokens.dot} 1.2px, transparent 1.2px)`,
                  backgroundSize: '20px 20px',
                }}
                className="p-7 sm:p-10 flex flex-col items-center justify-center min-h-[500px] text-center"
              >
                <div
                  style={{
                    backgroundColor: capsuleTokens.cardSoft,
                    borderColor: capsuleTokens.borderSoft,
                  }}
                  className="w-full max-w-xs border-2 rounded-[2rem] p-6 shadow-md"
                >
                  <div className="w-24 h-24 mx-auto mb-2 animate-float-soft">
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
                  <h2 style={{ color: capsuleTokens.textMain }} className="text-lg font-extrabold">
                    Untuk {activeCapsuleOrder.recipientName}
                  </h2>
                  <p style={{ color: capsuleTokens.textSub }} className="text-xs mt-1">
                    Dari {activeCapsuleOrder.senderName}. Masukkan PIN rahasia dari pengirim.
                  </p>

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

                  <div className="grid grid-cols-3 gap-2 max-w-[215px] mx-auto">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => handlePressCapsulePin(k)}
                        style={{
                          borderColor: capsuleTokens.borderSoft,
                          color: capsuleTokens.textMain,
                        }}
                        className="h-11 rounded-2xl bg-white hover:opacity-90 border-2 font-mono text-sm font-bold active:scale-[0.98] cursor-pointer"
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Unlocked Capsule Dashboard */
              <div
                style={{
                  backgroundColor: capsuleTokens.bg,
                  backgroundImage: `radial-gradient(${capsuleTokens.dot} 1.2px, transparent 1.2px)`,
                  backgroundSize: '20px 20px',
                }}
                className="p-5 sm:p-7 space-y-5"
              >
                {/* Top Bar */}
                <div className="flex items-center justify-between text-xs">
                  <span
                    style={{
                      borderColor: capsuleTokens.borderSoft,
                      color: capsuleTokens.textMain,
                    }}
                    className="inline-flex items-center gap-1.5 bg-white border-2 px-3 py-1 rounded-full font-bold"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    {capsuleOpenedIds.length} / {CARD_KEYS.length} Kapsul Terbuka
                  </span>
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
                    className="rounded-full border-2 bg-white px-3 py-1 font-bold cursor-pointer"
                  >
                    ↻ Reset kartu
                  </button>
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
                    className="px-3 py-1 rounded-full border-2 font-bold text-xs cursor-pointer"
                  >
                    🔒 Kunci
                  </button>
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
                  className="cursor-pointer select-none border-2 rounded-3xl p-4 sm:p-5 flex items-center gap-4"
                >
                  <div
                    className={`w-20 h-20 sm:w-24 sm:h-24 shrink-0 animate-float-soft transition-transform ${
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
                      className="text-base sm:text-lg font-extrabold leading-snug"
                    >
                      Hai {activeCapsuleOrder.recipientName}, dari {activeCapsuleOrder.senderName}{' '}
                      {isPinkCapsule ? '💖' : '💛'}
                    </h2>
                    <div
                      style={{ color: capsuleTokens.textMain }}
                      className="mt-2 bg-white/95 rounded-2xl rounded-tl-sm px-3 py-2 text-xs font-semibold"
                    >
                      {capsuleTokens.quotes[capsuleQuoteIdx % capsuleTokens.quotes.length]}
                    </div>
                  </div>
                </div>

                {/* 6 Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {CARD_KEYS.map((k) => {
                    const c = activeCapsuleOrder.cards[k] || DEFAULT_CARDS[k];
                    const st = cardBadgeStyles[k];
                    const opened = capsuleOpenedIds.includes(k);

                    return (
                      <div
                        key={k}
                        onClick={() => handleStartEnvelope(k)}
                        style={{ borderColor: capsuleTokens.borderSoft }}
                        className="cursor-pointer bg-white hover:shadow-md rounded-3xl p-4 border-2 transition flex flex-col justify-between relative overflow-hidden"
                      >
                        <div
                          style={{
                            backgroundColor: opened ? '#34D399' : capsuleTokens.accent,
                          }}
                          className="absolute top-0 left-0 right-0 h-1.5"
                        />
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5 pt-1">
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
                          </div>
                          <h3
                            style={{ color: capsuleTokens.textMain }}
                            className="font-bold text-sm leading-snug"
                          >
                            {c.title}
                          </h3>
                          <p className="text-xs text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
                            {c.body}
                          </p>
                        </div>
                        <div
                          style={{ color: capsuleTokens.textSub }}
                          className="mt-3.5 pt-2 border-t border-dashed border-zinc-200 flex items-center justify-between text-[11px] font-bold"
                        >
                          <span>Dari {activeCapsuleOrder.senderName}</span>
                          <span>Buka Amplop →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
