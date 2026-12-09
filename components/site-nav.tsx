'use client';
import Link from 'next/link';
import { useColorScheme } from './use-color-scheme';
import { Sun, Moon, Heart, ArrowRight } from './ui/icons';

export default function SiteNav() {
  const { isDark, toggleTheme } = useColorScheme();
  return (
    <header className="site-nav">
      <Link
        href="/"
        className="wordmark inline-flex items-center gap-2"
        aria-label="Kapsul.id beranda"
      >
        kapsul.id
        <Heart className="w-5 h-5 text-rose-500" />
      </Link>
      <nav aria-label="Navigasi publik">
        <Link href="/" className="home-link">
          Beranda
        </Link>
        <Link href="/demo/kapsul">Demo Kapsul</Link>
        <button
          type="button"
          className="theme-toggle grid place-items-center"
          aria-label={isDark ? 'Aktifkan light mode' : 'Aktifkan dark mode'}
          aria-pressed={isDark}
          onClick={toggleTheme}
        >
          {isDark ? <Sun /> : <Moon />}
        </button>
        <Link href="/orders" className="site-cta nav-cta">
          Buat Kapsul
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </nav>
    </header>
  );
}
