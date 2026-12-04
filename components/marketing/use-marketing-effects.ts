'use client';
import { useEffect, useRef } from 'react';

export function useMarketingEffects() {
  const cursor = useRef<HTMLSpanElement>(null);
  const sparks = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const position = useRef({ x: 0, y: 0 });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return {
    cursor,
    sparks,
    onPointerMove(event: React.PointerEvent) {
      if (
        event.pointerType !== 'mouse' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      )
        return;
      position.current = { x: event.clientX, y: event.clientY };
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        if (cursor.current) {
          cursor.current.style.transform = `translate3d(${position.current.x + 12}px,${position.current.y + 12}px,0)`;
          cursor.current.style.opacity = '1';
        }
        frame.current = 0;
      });
    },
    onPointerLeave() {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      if (cursor.current) cursor.current.style.opacity = '0';
    },
    triggerHoverGlitter(event: React.MouseEvent<HTMLElement>) {
      if (!sparks.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = event.currentTarget.getBoundingClientRect();
      for (let i = 0; i < 5; i++) {
        const particle = document.createElement('span');
        particle.textContent = '✦';
        particle.className = 'marketing-spark';
        particle.style.left = `${rect.left + Math.random() * rect.width}px`;
        particle.style.top = `${rect.top + Math.random() * rect.height}px`;
        particle.style.color = i % 2 ? '#f472b6' : '#fbbf24';
        particle.addEventListener('animationend', () => particle.remove(), { once: true });
        sparks.current.append(particle);
      }
      while (sparks.current.childElementCount > 20) sparks.current.firstElementChild?.remove();
    },
  };
}
