'use client';
import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import SiteNav from './site-nav';
import { useColorScheme } from './use-color-scheme';
import { useMarketingEffects } from './marketing/use-marketing-effects';
import { Heart } from './ui/icons';
import Ambient from './marketing/ambient';
import Hero from './marketing/hero';
import Journey from './marketing/journey';
import Moments from './marketing/moments';
import Themes from './marketing/themes';
import Closing from './marketing/closing';

const EnvelopeDemo = dynamic(() => import('./marketing/envelope-demo'));

export default function Landing() {
  const { isDark } = useColorScheme();
  const router = useRouter();
  const fx = useMarketingEffects();
  const [demoOpen, setDemoOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const closeDemo = useCallback(() => setDemoOpen(false), []);
  const props = {
    isDark,
    triggerHoverGlitter: paused ? () => {} : fx.triggerHoverGlitter,
    navigateTo(route: string) {
      if (route === '/capsule') router.push('/demo/kapsul');
      else router.push(route);
    },
    goToOrderWithTheme(theme: 'pasangan' | 'sahabat') {
      router.push(`/orders?theme=${theme}`);
    },
    handleStartEnvelope() {
      setDemoOpen(true);
    },
  };
  return (
    <div
      className={`reference-landing min-h-screen ${isDark ? 'bg-[#0C0C0E] text-zinc-100' : 'bg-[#FAFAF9] text-[#18181B]'} ${paused ? 'motion-paused' : ''}`}
      onPointerMove={paused ? undefined : fx.onPointerMove}
      onPointerLeave={fx.onPointerLeave}
    >
      <SiteNav />
      <span
        ref={fx.cursor}
        className="marketing-cursor fixed top-0 left-0 z-[100] pointer-events-none opacity-0 text-rose-400"
        aria-hidden="true"
      >
        <Heart className="w-6 h-6 fill-rose-400/50" />
      </span>
      <div
        ref={fx.sparks}
        className="pointer-events-none fixed inset-0 z-[100]"
        aria-hidden="true"
      />
      <main
        id="demo"
        className={`relative overflow-hidden ${isDark ? 'bg-gradient-to-b from-[#130D11] via-[#0E0B0D] to-[#120E10]' : 'bg-gradient-to-b from-[#FFF6F8] via-[#FFFDFD] to-[#FFF8F9]'}`}
      >
        <Ambient isDark={isDark} />
        <Hero {...props} />
        <Journey {...props} />
        <Moments {...props} />
        <Themes {...props} />
        <Closing {...props} />
      </main>
      <footer className="landing-footer">
        <a href="/" className="wordmark">
          kapsul.id ♡
        </a>
        <p>Surat kecil untuk orang terdekatmu.</p>
        <button
          type="button"
          className="text-link"
          aria-pressed={paused}
          onClick={() => {
            setPaused(!paused);
            fx.onPointerLeave();
          }}
        >
          {paused ? 'Jalankan animasi' : 'Jeda animasi'}
        </button>
      </footer>
      {demoOpen && <EnvelopeDemo onClose={closeDemo} />}
    </div>
  );
}
