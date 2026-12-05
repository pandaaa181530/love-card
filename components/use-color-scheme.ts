'use client';
import { useEffect, useSyncExternalStore } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';
let memoryPreference: boolean | null = null;
let transitionRunning = false;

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
    async toggleTheme(event?: MouseEvent<HTMLButtonElement>) {
      if (transitionRunning) return;
      const next = !snapshot();
      const apply = () => {
        memoryPreference = next;
        try {
          localStorage.setItem('kapsul-color-scheme', next ? 'dark' : 'light');
        } catch {}
        document.documentElement.dataset.colorScheme = next ? 'dark' : 'light';
        flushSync(() => window.dispatchEvent(new Event('kapsul-theme-change')));
      };
      if (
        !document.startViewTransition ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        apply();
        return;
      }
      const rect = event?.currentTarget.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : 32;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      transitionRunning = true;
      document.documentElement.classList.add('theme-ripple-transition');
      try {
        const transition = document.startViewTransition(apply);
        await transition.ready;
        const wave = document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 650,
            easing: 'cubic-bezier(.22,1,.36,1)',
            pseudoElement: '::view-transition-new(root)',
            fill: 'both',
          },
        );
        await Promise.all([wave.finished, transition.finished]);
      } catch {
        if (snapshot() !== next) apply();
      } finally {
        document.documentElement.classList.remove('theme-ripple-transition');
        transitionRunning = false;
      }
    },
  };
}
