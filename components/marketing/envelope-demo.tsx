'use client';
import { useEffect, useRef, useState } from 'react';
import { X } from '../ui/icons';

export default function EnvelopeDemo({ onClose }: { onClose: () => void }) {
  const [stage, setStage] = useState('closed');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', close);
    return () => {
      timers.current.forEach(clearTimeout);
      document.removeEventListener('keydown', close);
      previous?.focus();
    };
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-[160] grid place-items-center bg-black/60 backdrop-blur-sm p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Demo amplop 3D"
        className="demo-dialog relative rounded-3xl border p-5 pt-14 sm:p-8 sm:pt-14 w-full min-w-0 max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto text-center"
        onKeyDown={(event) => {
          if (event.key === 'Tab') {
            const buttons =
              event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
            const first = buttons[0],
              last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first?.focus();
            }
          }
        }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          type="button"
          aria-label="Tutup demo"
          className="absolute top-2 right-2 z-10 w-11 h-11 grid place-items-center rounded-full cursor-pointer"
        >
          <X />
        </button>
        <div className={`envelope-scene stage-${stage} mx-auto max-w-full`}>
          {stage === 'letter' ? (
            <div className="demo-letter" aria-live="polite">
              <h3 className="font-serif text-3xl">Hai, kamu.</h3>
              <p className="mt-4 leading-relaxed">
                Kalau hari ini terasa berat, istirahat sebentar. Aku selalu ingin mendengar
                ceritamu.
              </p>
              <p className="letter-signature">Dari seseorang yang peduli ♡</p>
              <button type="button" className="text-link" onClick={() => setStage('closed')}>
                Lipat lagi suratnya
              </button>
            </div>
          ) : (
            <button
              type="button"
              aria-label="Tap amplop untuk membuka"
              className="envelope-button"
              disabled={stage !== 'closed'}
              onClick={() => {
                setStage('opening');
                timers.current.push(
                  setTimeout(() => setStage('zooming'), 740),
                  setTimeout(() => setStage('letter'), 1520),
                );
              }}
            >
              <span className="envelope-paper">
                Ada surat kecil untukmu <b>♡</b>
              </span>
              <span className="envelope-back" />
              <span className="envelope-front" />
              <span className="envelope-flap" />
              <span className="envelope-seal">♡</span>
            </button>
          )}
        </div>
        <p className="text-xs mt-5">
          {stage === 'closed'
            ? 'Tap amplop untuk membuka'
            : stage === 'letter'
              ? 'Contoh surat. Isi kapsulmu bisa kamu tulis sendiri.'
              : 'Membuka surat…'}
        </p>
      </div>
    </div>
  );
}
