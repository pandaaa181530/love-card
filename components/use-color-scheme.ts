'use client';
import { useEffect, useSyncExternalStore } from 'react';
let memoryPreference: boolean | null = null;

function snapshot() {
  if (memoryPreference !== null) return memoryPreference;
  try {
    const saved = localStorage.getItem('kapsul-color-scheme');
    if (saved === 'dark' || saved === 'light') return saved === 'dark';
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}
function subscribe(update: () => void) {
  const storageChanged = () => {
    memoryPreference = null;
    update();
  };
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', update);
  window.addEventListener('storage', storageChanged);
  window.addEventListener('kapsul-theme-change', update);
  return () => {
    media.removeEventListener('change', update);
    window.removeEventListener('storage', storageChanged);
    window.removeEventListener('kapsul-theme-change', update);
  };
}
export function useColorScheme() {
  const isDark = useSyncExternalStore(subscribe, snapshot, () => false);
  useEffect(() => {
    document.documentElement.dataset.colorScheme = isDark ? 'dark' : 'light';
  }, [isDark]);
  return {
    isDark,
    toggleTheme() {
      const next = !snapshot();
      memoryPreference = next;
      try {
        localStorage.setItem('kapsul-color-scheme', next ? 'dark' : 'light');
      } catch {}
      document.documentElement.dataset.colorScheme = next ? 'dark' : 'light';
      window.dispatchEvent(new Event('kapsul-theme-change'));
    },
  };
}
