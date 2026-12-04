import { memo } from 'react';
import type { ThemeMode } from './model';
function CapsuleMascot({
  theme,
  mood = 'normal',
}: {
  theme: ThemeMode;
  mood?: 'normal' | 'love' | 'angry';
}) {
  if (mood === 'angry')
    return (
      <svg
        viewBox="0 0 104 100"
        className="w-full h-full"
        role="img"
        aria-label="Nailong marah karena PIN salah"
      >
        <path
          d="M30 44 C30 16 74 16 74 44 C74 55 86 88 52 88 C18 88 30 55 30 44"
          fill="#FFD93D"
          stroke="#3E2723"
          strokeWidth="3"
        />
        <path
          d="M36 37 L47 42 M68 37 L57 42 M38 45 L46 45 M58 45 L66 45 M46 56 Q52 48 58 56"
          fill="none"
          stroke="#3E2723"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse cx="35" cy="50" rx="5" ry="3" fill="#FB7185" />
        <ellipse cx="69" cy="50" rx="5" ry="3" fill="#FB7185" />
      </svg>
    );

  if (theme === 'sahabat') {
    if (mood === 'love') {
      return (
        <svg viewBox="0 0 104 102" className="w-full h-full" fill="none">
          <circle cx="52" cy="54" r="42" fill="#FCE7F3" opacity="0.9" />
          <circle cx="52" cy="54" r="32" fill="#FBCFE8" opacity="0.75" />
          <path
            d="M27 36 C24 49 23 64 28 73 C31 75 35 72 36 66 L68 66 C69 72 73 75 76 73 C81 64 80 49 77 36 C75 21 65 14 52 14 C39 14 29 21 27 36 Z"
            fill="#4A2545"
            stroke="#500724"
            strokeWidth="2.3"
          />
          <path
            d="M52 17 L42 11 L44 20 Z M52 17 L62 11 L60 20 Z"
            fill="#EC4899"
            stroke="#500724"
            strokeWidth="1.8"
          />
          <path
            d="M36 58 L68 58 L73 84 L31 84 Z"
            fill="#F472B6"
            stroke="#500724"
            strokeWidth="2.3"
          />
          <path
            d="M32 37 C32 25 40 20 52 20 C64 20 72 25 72 37 C72 48 64 56 52 56 C40 56 32 48 32 37 Z"
            fill="#FFE4D6"
            stroke="#500724"
            strokeWidth="2.3"
          />
          <path
            d="M32 36 C32 23 41 18 52 18 C63 18 72 23 72 36 C69 30 65 27 61 32 C58 26 54 26 52 33 C50 26 46 26 43 32 C39 27 35 30 32 36 Z"
            fill="#4A2545"
            stroke="#500724"
            strokeWidth="2.1"
          />
          <path
            d="M38 41 Q42.5 35.5 47 41 M57 41 Q61.5 35.5 66 41"
            stroke="#500724"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <ellipse cx="37" cy="46" rx="4.5" ry="2.5" fill="#F43F5E" opacity="0.65" />
          <ellipse cx="67" cy="46" rx="4.5" ry="2.5" fill="#F43F5E" opacity="0.65" />
          <path d="M48 46.5 Q52 52 56 46.5 Z" fill="#EC4899" stroke="#500724" strokeWidth="1.8" />
          <path
            d="M52 84 C52 84 36 73 36 63.5 C36 58 40.5 54.5 45.8 54.5 C49 54.5 51 56.2 52 58.2 C53 56.2 55 54.5 58.2 54.5 C63.5 54.5 68 58 68 63.5 C68 73 52 84 52 84 Z"
            fill="#EC4899"
            stroke="#500724"
            strokeWidth="2.3"
          />
          <circle cx="38" cy="66" r="4" fill="#FFE4D6" stroke="#500724" strokeWidth="2" />
          <circle cx="66" cy="66" r="4" fill="#FFE4D6" stroke="#500724" strokeWidth="2" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 104 100" className="w-full h-full" fill="none">
        <path
          d="M27 36 C24 49 23 64 28 73 C31 75 35 72 36 66 L68 66 C69 72 73 75 76 73 C81 64 80 49 77 36 C75 21 65 14 52 14 C39 14 29 21 27 36 Z"
          fill="#4A2545"
          stroke="#500724"
          strokeWidth="2.3"
        />
        <path
          d="M52 17 L42 11 L44 20 Z M52 17 L62 11 L60 20 Z"
          fill="#EC4899"
          stroke="#500724"
          strokeWidth="1.8"
        />
        <path d="M36 58 L68 58 L73 83 L31 83 Z" fill="#F472B6" stroke="#500724" strokeWidth="2.3" />
        <path d="M43 58 L52 65 L61 58" fill="#FDF2F8" stroke="#500724" strokeWidth="1.8" />
        <path
          d="M32 37 C32 25 40 20 52 20 C64 20 72 25 72 37 C72 48 64 56 52 56 C40 56 32 48 32 37 Z"
          fill="#FFE4D6"
          stroke="#500724"
          strokeWidth="2.3"
        />
        <path
          d="M32 36 C32 23 41 18 52 18 C63 18 72 23 72 36 C69 30 65 27 61 32 C58 26 54 26 52 33 C50 26 46 26 43 32 C39 27 35 30 32 36 Z"
          fill="#4A2545"
          stroke="#500724"
          strokeWidth="2.1"
        />
        <circle cx="42.5" cy="41" r="3.4" fill="#500724" />
        <circle cx="43.6" cy="39.8" r="1.2" fill="#FFF" />
        <circle cx="61.5" cy="41" r="3.4" fill="#500724" />
        <circle cx="62.6" cy="39.8" r="1.2" fill="#FFF" />
        <ellipse cx="37" cy="46" rx="4.2" ry="2.4" fill="#F43F5E" opacity="0.6" />
        <ellipse cx="67" cy="46" rx="4.2" ry="2.4" fill="#F43F5E" opacity="0.6" />
        <path d="M48 47 Q52 52 56 47" stroke="#500724" strokeWidth="2.3" strokeLinecap="round" />
        <line
          x1="78"
          y1="62"
          x2="78"
          y2="79"
          stroke="#500724"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="78" cy="55" r="7.5" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.2" />
        <path
          d="M78 58.5 C78 58.5 73.5 55.3 73.5 52.8 C73.5 51.2 74.8 50.3 76.2 50.3 C77.1 50.3 77.7 50.8 78 51.4 C78.3 50.8 78.9 50.3 79.8 50.3 C81.2 50.3 82.5 51.2 82.5 52.8 C82.5 55.3 78 58.5 78 58.5 Z"
          fill="#EC4899"
        />
      </svg>
    );
  }

  if (mood === 'love') {
    return (
      <svg viewBox="0 0 104 102" className="w-full h-full" fill="none">
        <circle cx="52" cy="54" r="42" fill="#FFE4E6" opacity="0.7" />
        <circle cx="52" cy="54" r="33" fill="#FEF08A" opacity="0.6" />
        <path
          d="M24 73 Q12 69 15 61 Q20 63 27 65"
          fill="#FFD93D"
          stroke="#3E2723"
          strokeWidth="2.4"
        />
        <path
          d="M46 22 L52 13 L58 22 M34 26 L37 18 L43 23"
          fill="#F59E0B"
          stroke="#3E2723"
          strokeWidth="2.2"
        />
        <path
          d="M30 43 C30 27 40 21 52 21 C64 21 74 27 74 43 C74 50 71 54 75 62 C79 71 75 86 52 86 C29 86 25 71 29 62 C33 54 30 50 30 43 Z"
          fill="#FFD93D"
          stroke="#3E2723"
          strokeWidth="2.5"
        />
        <path
          d="M36 42 Q41.5 35.5 47 42 M57 42 Q62.5 35.5 68 42"
          stroke="#3E2723"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <ellipse cx="35" cy="47.5" rx="5" ry="3" fill="#FB7185" opacity="0.85" />
        <ellipse cx="69" cy="47.5" rx="5" ry="3" fill="#FB7185" opacity="0.85" />
        <path d="M47 48 Q52 54.5 57 48 Z" fill="#FB7185" stroke="#3E2723" strokeWidth="2" />
        <path
          d="M52 81 C52 81 35 69.5 35 59.5 C35 53.5 40 50 45.5 50 C48.8 50 51 51.8 52 54 C53 51.8 55.2 50 58.5 50 C64 50 69 53.5 69 59.5 C69 69.5 52 81 52 81 Z"
          fill="#FB7185"
          stroke="#3E2723"
          strokeWidth="2.3"
        />
        <path
          d="M30 57 Q34 65 42 64 Q44 60 36 53 M74 57 Q70 65 62 64 Q60 60 68 53"
          fill="#FFD93D"
          stroke="#3E2723"
          strokeWidth="2.3"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 104 100" className="w-full h-full" fill="none">
      <path
        d="M24 72 Q12 68 15 60 Q20 62 27 64"
        fill="#FFD93D"
        stroke="#3E2723"
        strokeWidth="2.4"
      />
      <path
        d="M46 23 L52 14 L58 23 M34 27 L37 19 L43 24"
        fill="#F59E0B"
        stroke="#3E2723"
        strokeWidth="2.2"
      />
      <path
        d="M30 44 C30 28 40 22 52 22 C64 22 74 28 74 44 C74 51 71 55 75 63 C79 72 75 86 52 86 C29 86 25 72 29 63 C33 55 30 51 30 44 Z"
        fill="#FFD93D"
        stroke="#3E2723"
        strokeWidth="2.5"
      />
      <ellipse cx="52" cy="70" rx="14" ry="12" fill="#FFFBEB" />
      <circle cx="42" cy="44" r="3.8" fill="#3E2723" />
      <circle cx="43.2" cy="42.8" r="1.3" fill="#FFF" />
      <circle cx="62" cy="44" r="3.8" fill="#3E2723" />
      <circle cx="63.2" cy="42.8" r="1.3" fill="#FFF" />
      <ellipse cx="36" cy="49" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.75" />
      <ellipse cx="68" cy="49" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.75" />
      <path d="M47 50 Q52 56 57 50" stroke="#3E2723" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M80 38 L84 34 M83 43 L88 42"
        stroke="#D97706"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default memo(CapsuleMascot);
