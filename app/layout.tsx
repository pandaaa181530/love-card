import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { PricingProvider } from '@/components/pricing-provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kapsul Digital | Hadiah untuk Orang Terdekat',
  description: 'Kapsul waktu berisi surat dan kejutan untuk kamu.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Infant:ital,wght@0,600;0,700;1,600;1,700&family=Great+Vibes&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <PricingProvider>{children}</PricingProvider>
        <Analytics />
      </body>
    </html>
  );
}
