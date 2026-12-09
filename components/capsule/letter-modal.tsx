'use client';
import CapsuleMascot from './mascot';
import { DEFAULT_CARDS } from './model';
import SpecialCard from './special-card';

import type { CapsuleController } from './use-capsule-controller';
type Props = Pick<
  CapsuleController,
  | 'demo'
  | 'activeModalCardKey'
  | 'activeCapsuleOrder'
  | 'setActiveModalCardKey'
  | 'isPinkCapsule'
  | 'capsuleCustomFood'
  | 'capsuleEnergy'
  | 'spawnHearts'
  | 'audioRef'
  | 'localSong'
  | 'setLocalSong'
  | 'setCapsuleEnergy'
  | 'setCapsuleCustomFood'
  | 'showToast'
  | 'capsuleWorryText'
  | 'setCapsuleWorryText'
  | 'handleDestroyWorry'
>;
export default function LetterModal({
  demo,
  activeModalCardKey,
  activeCapsuleOrder,
  setActiveModalCardKey,
  isPinkCapsule,
  capsuleCustomFood,
  capsuleEnergy,
  spawnHearts,
  audioRef,
  localSong,
  setLocalSong,
  setCapsuleEnergy,
  setCapsuleCustomFood,
  showToast,
  capsuleWorryText,
  setCapsuleWorryText,
  handleDestroyWorry,
}: Props) {
  return (
    <>
      {activeModalCardKey && activeCapsuleOrder && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalCardKey(null);
          }}
          className="fixed inset-0 z-[105] flex items-end sm:items-center justify-center bg-zinc-950/50 backdrop-blur-xs p-0 sm:p-4"
        >
          {(() => {
            const c =
              activeCapsuleOrder.cards[activeModalCardKey] || DEFAULT_CARDS[activeModalCardKey];
            const isNight = activeModalCardKey === 'malam';
            const surfaceClass = isNight
              ? 'bg-[#1E1B4B] text-indigo-50 border-indigo-400'
              : isPinkCapsule
                ? 'bg-[#FFF5F9] text-[#500724] border-[#EC4899]'
                : 'bg-[#FFFDF5] text-[#3E2723] border-[#D97706]';

            const chosenFood = capsuleCustomFood.trim() || 'Ice Chocolate & Toast Hangat';

            return (
              <div
                className={`w-full max-w-2xl max-h-[90dvh] overflow-y-auto shadow-2xl ${surfaceClass} border-2 p-5 sm:p-8 lg:p-10 rounded-t-3xl sm:rounded-3xl space-y-5 break-words`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="w-11 h-11 shrink-0 rounded-2xl bg-white p-1">
                      <CapsuleMascot
                        theme={activeCapsuleOrder.theme}
                        mood={
                          activeModalCardKey === 'capek' && capsuleEnergy >= 100 ? 'love' : 'normal'
                        }
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold opacity-75">{c.tag}</span>
                      <h4 className="text-lg sm:text-2xl font-extrabold leading-tight">
                        {c.title}
                      </h4>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveModalCardKey(null)}
                    aria-label="Tutup surat"
                    className="w-11 h-11 shrink-0 rounded-full bg-white/90 text-zinc-800 font-bold text-xs cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {activeModalCardKey === 'special' ? (
                  <SpecialCard order={activeCapsuleOrder} showToast={showToast} />
                ) : (
                  <div
                    className={`${
                      isNight
                        ? 'bg-[#282463] border-indigo-400/40 text-indigo-100'
                        : 'bg-white border-zinc-200 text-zinc-800'
                    } border rounded-2xl p-4 sm:p-6 font-serif text-base sm:text-lg leading-relaxed space-y-2`}
                  >
                    <p>{c.body}</p>
                    <p className="font-sans text-xs font-bold opacity-75 pt-2">
                      — {activeCapsuleOrder.senderName} {isPinkCapsule ? '💖' : '💛'}
                    </p>
                  </div>
                )}

                {activeModalCardKey === 'kangen' && (
                  <div className="space-y-3">
                    <div
                      className={`bg-white border-2 ${
                        isPinkCapsule ? 'border-pink-300' : 'border-amber-300'
                      } rounded-2xl p-3.5 flex items-center justify-between gap-3`}
                    >
                      <div className="min-w-0">
                        <div
                          className={`text-[11px] font-bold ${
                            isPinkCapsule ? 'text-pink-600' : 'text-amber-700'
                          }`}
                        >
                          🎵 Lagu Spesial
                        </div>
                        <div className="text-xs font-extrabold text-zinc-900 truncate mt-0.5">
                          {activeCapsuleOrder.songTitle}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => spawnHearts(e, activeCapsuleOrder.theme, 12)}
                        className={`px-3 py-1.5 rounded-full ${
                          isPinkCapsule ? 'bg-pink-500 text-white' : 'bg-amber-400 text-zinc-900'
                        } font-bold text-xs shrink-0 cursor-pointer`}
                      >
                        Pelukan musik
                      </button>
                    </div>
                    <audio
                      ref={audioRef}
                      controls
                      src={
                        localSong ||
                        activeCapsuleOrder.audioUrl ||
                        '/audio/bergema-sampai-selamanya.mp3'
                      }
                      className="w-full"
                    />
                    <label className="block text-xs font-bold">
                      Pilih lagu dari perangkat
                      <input
                        type="file"
                        accept="audio/*"
                        className="block mt-2 w-full"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setLocalSong(URL.createObjectURL(file));
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={(e) => spawnHearts(e, activeCapsuleOrder.theme, 18)}
                      className="w-full py-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      💖 Kirim Pelukan Virtual ke {activeCapsuleOrder.senderName}
                    </button>
                  </div>
                )}

                {activeModalCardKey === 'capek' && (
                  <div
                    className={`bg-white border-2 ${
                      isPinkCapsule ? 'border-pink-300' : 'border-amber-300'
                    } rounded-2xl p-4 space-y-3 text-center`}
                  >
                    <div className="flex justify-between text-xs font-bold">
                      <span>⚡ Baterai Semangat</span>
                      <span>{capsuleEnergy}%</span>
                    </div>
                    <div className="w-full h-3.5 bg-zinc-100 rounded-full overflow-hidden p-0.5 border border-zinc-300">
                      <div
                        style={{ width: `${capsuleEnergy}%` }}
                        className={`h-full ${
                          isPinkCapsule
                            ? 'bg-gradient-to-r from-pink-400 to-rose-500'
                            : 'bg-gradient-to-r from-amber-300 to-emerald-400'
                        } rounded-full transition-all duration-300`}
                      />
                    </div>
                    {capsuleEnergy >= 100 ? (
                      <div className="pt-2 space-y-2">
                        <div
                          onClick={(e) => spawnHearts(e, activeCapsuleOrder.theme, 14)}
                          className="w-24 h-24 mx-auto animate-float-soft cursor-pointer"
                        >
                          <CapsuleMascot theme={activeCapsuleOrder.theme} mood="love" />
                        </div>
                        <p className="font-serif italic text-xs font-semibold">
                          "Energi 100% penuh! {activeCapsuleOrder.senderName} selalu bangga sama
                          kamu {isPinkCapsule ? '💖' : '💛'}"
                        </p>
                        <button
                          type="button"
                          onClick={() => setCapsuleEnergy(40)}
                          className="text-[11px] underline opacity-75 cursor-pointer"
                        >
                          ↻ Isi ulang lagi
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          spawnHearts(e, activeCapsuleOrder.theme, 7);
                          setCapsuleEnergy((v) => Math.min(100, v + 30));
                        }}
                        className={`w-full py-2.5 rounded-2xl ${
                          isPinkCapsule ? 'bg-pink-500 text-white' : 'bg-amber-400 text-zinc-900'
                        } font-extrabold text-xs cursor-pointer`}
                      >
                        {isPinkCapsule
                          ? '🫰 Tap Kepala Idol buat Recharge (+30%)'
                          : '🫳 Tap Kepala Nailong buat Recharge (+30%)'}
                      </button>
                    )}
                  </div>
                )}

                {activeModalCardKey === 'lapar' && (
                  <div
                    className={`bg-white border-2 ${
                      isPinkCapsule ? 'border-pink-300' : 'border-amber-300'
                    } rounded-2xl p-4 space-y-3`}
                  >
                    <label className="block text-xs font-bold">
                      ✍️ Tulis makanan / jajanan yang lagi kamu pengen:
                    </label>
                    <input
                      type="text"
                      value={capsuleCustomFood}
                      onChange={(e) => setCapsuleCustomFood(e.target.value)}
                      placeholder="Contoh: Seblak, Ramen, Boba, Matcha..."
                      className="w-full rounded-xl bg-zinc-50 border border-zinc-300 focus:outline-none px-3.5 py-2 text-xs font-semibold text-zinc-900"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        spawnHearts(e, activeCapsuleOrder.theme, 12);
                        if (demo) {
                          showToast(
                            `Contoh permintaan: Aku ingin ${chosenFood}. Pada kapsul asli, pesan ini dikirim ke WhatsApp pengirim.`,
                          );
                          return;
                        }
                        const msg = isPinkCapsule
                          ? `Bestie!! Aku lagi pengen ${chosenFood} nih, ayo gas hangout/jajan! Saranghae bestie terbaikku 💖🎤`
                          : `Aku mau makan ${chosenFood} maaciww sayang lopyu banyak-banyak`;
                        showToast(`Membuka WhatsApp (${activeCapsuleOrder.waNumber})`);
                        window.open(
                          `https://wa.me/${activeCapsuleOrder.waNumber}?text=${encodeURIComponent(msg)}`,
                          '_blank',
                          'noopener,noreferrer',
                        );
                      }}
                      className="w-full py-3 rounded-2xl bg-zinc-900 text-white font-bold text-xs cursor-pointer"
                    >
                      🎟️ Klaim Kupon & Kirim WA ke {activeCapsuleOrder.senderName}
                    </button>
                  </div>
                )}

                {activeModalCardKey === 'malam' && (
                  <div className="bg-[#282463] border border-indigo-400/50 rounded-2xl p-4 space-y-2.5">
                    <div className="text-xs font-bold text-indigo-100">
                      🗑️✨ Mesin Penghancur Overthinking
                    </div>
                    <textarea
                      rows={3}
                      value={capsuleWorryText}
                      onChange={(e) => setCapsuleWorryText(e.target.value)}
                      placeholder="Tumpahin pikiran berisik malam ini di sini..."
                      className="w-full rounded-xl bg-[#1E1B4B] border border-indigo-400/50 focus:border-pink-400 focus:outline-none p-3 text-xs text-indigo-50 placeholder:text-indigo-300/50 resize-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleDestroyWorry(activeCapsuleOrder.senderName, activeCapsuleOrder.theme)
                      }
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-indigo-500 text-white font-bold text-xs cursor-pointer"
                    >
                      💥 Hancurkan & Lepaskan ke Langit Malam
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}
    </>
  );
}
