import type { MouseEvent } from 'react';
export interface MarketingSectionProps {
  isDark: boolean;
  triggerHoverGlitter: (event: MouseEvent<HTMLElement>) => void;
  navigateTo: (route: string) => void;
  goToOrderWithTheme: (theme: 'pasangan' | 'sahabat') => void;
  handleStartEnvelope: (key: string) => void;
}
