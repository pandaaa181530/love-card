'use client';
import Select from '../ui/select';
import DateTimePicker from '../ui/date-time-picker';
import { POLAROID_TEMPLATES, type PolaroidTemplateKey } from '@/lib/anniversary';
import type { CardDetail } from './model';

export default function AnniversaryConfig({
  card,
  onChange,
  onPhoto,
  processing,
}: {
  card: CardDetail;
  onChange: (patch: Partial<CardDetail>) => void;
  onPhoto: (slot: number, file: File | undefined) => void;
  processing: boolean[];
}) {
  const field =
    'w-full rounded-lg bg-white border border-[#E4E4E7] px-3 py-2 text-xs text-zinc-900';
  return (
    <div className="mt-3 pt-3 border-t border-zinc-200 space-y-3.5">
      <p className="text-xs font-semibold text-rose-600">
        Time-Locked Capsule & 3-Grid Polaroid Strip
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <DateTimePicker
          value={card.unlockAt || ''}
          onChange={(unlockAt) => onChange({ unlockAt })}
        />
        <div>
          <span className="block text-xs font-medium mb-1">Template Background Polaroid</span>
          <Select
            label="Template Background Polaroid"
            value={card.polaroidTemplate || 'rose-love'}
            onChange={(value) => onChange({ polaroidTemplate: value as PolaroidTemplateKey })}
            options={Object.entries(POLAROID_TEMPLATES).map(([value, template]) => ({
              value,
              label: template.name,
            }))}
          />
        </div>
      </div>
      <p className="text-xs">
        Upload hingga 3 Foto Kenangan · PNG/JPEG. Foto di atas 5 MB otomatis diperkecil menjadi JPEG
        sebelum diunggah.
      </p>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((slot) => (
          <label
            key={slot}
            className="photo-upload relative min-h-11 rounded-lg border border-dashed border-zinc-300 p-2.5 text-center cursor-pointer"
            aria-busy={processing[slot]}
          >
            <input
              type="file"
              disabled={processing[slot]}
              accept="image/png,image/jpeg"
              aria-label={`Foto #${slot + 1}`}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={(e) => {
                onPhoto(slot, e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            {card.polaroidPhotos?.[slot] && (
              <img
                src={card.polaroidPhotos[slot]}
                alt={`Pratinjau foto ${slot + 1}`}
                width={120}
                height={64}
                className="w-full h-16 object-cover rounded mb-1"
              />
            )}
            <span className="text-[11px] font-semibold" role="status">
              {processing[slot]
                ? 'Memproses foto...'
                : `${card.polaroidPhotos?.[slot] ? 'Ganti' : 'Foto'} #${slot + 1}`}
            </span>
          </label>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="text-xs font-medium space-y-1">
          <span>Caption Bawah Strip Polaroid</span>
          <input
            className={field}
            maxLength={160}
            value={card.polaroidCaption || ''}
            onChange={(e) => onChange({ polaroidCaption: e.target.value })}
            placeholder="Contoh: Malam pertama kita"
          />
        </label>
        <label className="text-xs font-medium space-y-1">
          <span>Pesan Rahasia di Balik Foto</span>
          <input
            className={field}
            maxLength={2000}
            value={card.polaroidBackNote || ''}
            onChange={(e) => onChange({ polaroidBackNote: e.target.value })}
            placeholder="Catatan manis saat foto diputar..."
          />
        </label>
      </div>
    </div>
  );
}
