'use client';
import { useEffect, useState } from 'react';
import { countdown, POLAROID_TEMPLATES } from '@/lib/anniversary';
import { downloadPolaroid } from '@/lib/polaroid';
import type { CapsuleOrder } from './model';

function useCountdown(unlockAt?: string) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    setNow(Date.now());
    if (!unlockAt || Date.parse(unlockAt) <= Date.now()) return;
    const timer = setInterval(() => {
      const tick = Date.now();
      setNow(tick);
      if (tick >= Date.parse(unlockAt)) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [unlockAt]);
  return countdown(unlockAt, now);
}

export function TimeLockBadge({ unlockAt }: { unlockAt?: string }) {
  const { locked } = useCountdown(unlockAt);
  return locked ? (
    <span className="text-[11px] font-bold text-amber-900 bg-amber-100 rounded-full px-2 py-1">
      Time-Locked
    </span>
  ) : null;
}

export default function SpecialCard({
  order,
  showToast,
}: {
  order: CapsuleOrder;
  showToast: (text: string) => void;
}) {
  const card = order.cards.special;
  const remaining = useCountdown(card.unlockAt);
  const [simulated, setSimulated] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const templateKey =
    card.polaroidTemplate && Object.hasOwn(POLAROID_TEMPLATES, card.polaroidTemplate)
      ? card.polaroidTemplate
      : order.theme === 'sahabat'
        ? 'rose-love'
        : 'warm-amber';
  const template = POLAROID_TEMPLATES[templateKey];
  const caption = card.polaroidCaption || `Kenangan Spesial · ${order.recipientName}`;
  const photos = card.polaroidPhotos || [];
  if (remaining.locked && !simulated)
    return (
      <div className="bg-white border-2 border-amber-300 rounded-2xl p-5 text-center space-y-4 text-zinc-900">
        <p className="text-xs font-extrabold text-amber-900">TIME-LOCKED ANNIVERSARY CAPSULE</p>
        <p className="text-xs leading-relaxed text-zinc-600">
          Amplop dan foto rahasia dari <strong>{order.senderName}</strong> masih terkunci sampai
          tanggal spesial kalian tiba.
        </p>
        <div className="grid grid-cols-4 gap-2" role="timer" aria-label="Waktu menuju hari spesial">
          {(
            [
              ['Hari', remaining.days],
              ['Jam', remaining.hours],
              ['Menit', remaining.minutes],
              ['Detik', remaining.seconds],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="bg-amber-50 border border-amber-200 rounded-xl py-2.5 px-1">
              <div className="font-mono text-lg font-extrabold">
                {String(value).padStart(2, '0')}
              </div>
              <div className="text-[10px] font-bold text-amber-900">{label}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-zinc-600">
          Terbuka otomatis:{' '}
          {new Date(card.unlockAt!).toLocaleString('id-ID', {
            dateStyle: 'medium',
            timeStyle: 'short',
          })}
        </p>
        <button
          type="button"
          onClick={() => setSimulated(true)}
          className="w-full min-h-11 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs cursor-pointer"
        >
          Simulasi Waktu Tiba (Buka Sekarang)
        </button>
      </div>
    );
  return (
    <div className="space-y-4">
      <div className="bg-white border border-zinc-200 text-zinc-800 rounded-2xl p-4 sm:p-6 font-serif text-base sm:text-lg leading-relaxed space-y-2">
        <p>{card.body}</p>
        <p className="font-sans text-xs font-bold pt-2">{order.senderName}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <span>3-Grid Polaroid Strip ({template.name})</span>
        <span>Ketuk untuk membalik foto</span>
      </div>
      <button
        type="button"
        aria-label={flipped ? 'Lihat Strip Depan' : 'Balik Strip 3D'}
        aria-pressed={flipped}
        onClick={() => setFlipped((value) => !value)}
        className="polaroid-scene block w-full max-w-[270px] h-[440px] mx-auto cursor-pointer text-left"
      >
        <span className={`polaroid-inner ${flipped ? 'is-flipped' : ''}`}>
          <span
            aria-hidden={flipped}
            className="polaroid-face border-2 rounded-2xl p-3 shadow-lg flex flex-col gap-2"
            style={{
              background: `linear-gradient(${template.bg},${template.end})`,
              borderColor: template.border,
              color: template.ink,
            }}
          >
            <span className="text-[9px] font-mono truncate">
              KAPSUL.ID · {order.senderName} & {order.recipientName}
            </span>
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className="h-[106px] shrink-0 rounded-lg bg-white/70 p-0.5 overflow-hidden"
              >
                {photos[idx] ? (
                  <img
                    src={photos[idx]}
                    alt={`${caption} #${idx + 1}`}
                    width={240}
                    height={106}
                    className="w-full h-full object-cover rounded"
                  />
                ) : (
                  <span
                    className="flex items-center justify-center h-full text-xs"
                    style={{ color: '#52525B' }}
                  >
                    Foto #{idx + 1} belum ditambahkan
                  </span>
                )}
              </span>
            ))}
            <span className="font-serif text-xs font-bold truncate mt-auto">{caption}</span>
          </span>
          <span
            aria-hidden={!flipped}
            className="polaroid-face polaroid-back border-2 rounded-2xl p-6 shadow-lg flex flex-col justify-between text-center overflow-y-auto"
            style={{
              background: `linear-gradient(${template.bg},${template.end})`,
              borderColor: template.border,
              color: template.ink,
            }}
          >
            <span className="text-[10px] font-mono">SECRET NOTE · POLAROID BACK</span>
            <span className="my-auto py-4 font-serif italic text-base leading-relaxed break-words whitespace-pre-wrap">
              {card.polaroidBackNote ||
                'Terima kasih sudah hadir dan membuat setiap hari terasa lebih berarti.'}
            </span>
            <span className="text-xs font-bold">{order.senderName}</span>
          </span>
        </span>
      </button>
      <button
        type="button"
        disabled={downloading}
        className="w-full min-h-11 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs cursor-pointer disabled:opacity-50"
        onClick={async () => {
          if (downloading) return;
          setDownloading(true);
          try {
            await downloadPolaroid(
              photos,
              caption,
              templateKey,
              order.slug,
              `${order.senderName} & ${order.recipientName}`,
            );
            showToast('Strip Polaroid berhasil diunduh.');
          } catch {
            showToast('Gagal membuat PNG. Periksa koneksi dan coba kembali.');
          } finally {
            setDownloading(false);
          }
        }}
      >
        {downloading ? 'Menyiapkan File Cetak...' : 'Download Polaroid (Siap Cetak PNG)'}
      </button>
      {simulated && remaining.locked && (
        <button
          type="button"
          className="w-full min-h-11 rounded-xl border border-zinc-300 bg-white text-zinc-700 text-xs cursor-pointer"
          onClick={() => {
            setSimulated(false);
            setFlipped(false);
          }}
        >
          Kunci Kembali (Uji Tampilan Countdown)
        </button>
      )}
    </div>
  );
}
