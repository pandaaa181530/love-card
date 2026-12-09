export const POLAROID_TEMPLATES = {
  'rose-love': {
    name: 'Rose Love Film',
    bg: '#FFF1F5',
    end: '#FFD6E3',
    border: '#FDA4AF',
    ink: '#881337',
  },
  'warm-amber': {
    name: 'Warm Amber Vintage',
    bg: '#FFFDF5',
    end: '#FDE68A',
    border: '#FCD34D',
    ink: '#78350F',
  },
  'midnight-star': {
    name: 'Midnight Starlight',
    bg: '#1E1B4B',
    end: '#312E81',
    border: '#818CF8',
    ink: '#EEF2FF',
  },
  'minimal-cream': {
    name: 'Minimalist Cream',
    bg: '#FFFFFF',
    end: '#F4F4F5',
    border: '#D4D4D8',
    ink: '#18181B',
  },
} as const;
export type PolaroidTemplateKey = keyof typeof POLAROID_TEMPLATES;
export interface AnniversaryConfig {
  unlockAt?: string;
  polaroidTemplate?: PolaroidTemplateKey;
  polaroidPhotos?: string[];
  polaroidCaption?: string;
  polaroidBackNote?: string;
}

export function validAnniversary(value: AnniversaryConfig): boolean {
  return (
    (value.unlockAt === undefined ||
      value.unlockAt === '' ||
      (typeof value.unlockAt === 'string' &&
        value.unlockAt.length <= 40 &&
        /T.*(?:Z|[+-]\d{2}:\d{2})$/.test(value.unlockAt) &&
        Number.isFinite(Date.parse(value.unlockAt)))) &&
    (value.polaroidTemplate === undefined ||
      Object.hasOwn(POLAROID_TEMPLATES, value.polaroidTemplate)) &&
    (value.polaroidCaption === undefined ||
      (typeof value.polaroidCaption === 'string' && value.polaroidCaption.length <= 160)) &&
    (value.polaroidBackNote === undefined ||
      (typeof value.polaroidBackNote === 'string' && value.polaroidBackNote.length <= 2000)) &&
    (value.polaroidPhotos === undefined ||
      (Array.isArray(value.polaroidPhotos) &&
        value.polaroidPhotos.length <= 3 &&
        value.polaroidPhotos.every((src) => src === '')))
  );
}

export function countdown(unlockAt: string | undefined, now: number) {
  const target = unlockAt ? Date.parse(unlockAt) : 0;
  const total = Number.isFinite(target) ? Math.max(0, Math.ceil((target - now) / 1000)) : 0;
  return {
    locked: total > 0,
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}
