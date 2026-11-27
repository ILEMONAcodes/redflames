import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Link from 'next/link';
import { Camera } from 'lucide-react';
import { BRAND, STOREFRONT_HREF } from '@/config/brand';
import { CartProvider } from '@/context/CartContext';
import { FloatingActions, Header } from '@/components/SiteChrome';
import { RevealOnView } from '@/components/RevealOnView';
import { Wordmark } from '@/components/Wordmark';
import './globals.css';

const display = localFont({
  src: [
    { path: './fonts/instrument-serif.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-display',
  adjustFontFallback: 'Times New Roman',
  display: 'swap',
});
const body = localFont({ src: './fonts/dm-sans.woff2', variable: '--font-body', weight: '400 700', display: 'swap' });

export const metadata: Metadata = {
  title: { default: BRAND.name + ' | Nigerian Grill & Kitchen', template: '%s | ' + BRAND.name },
  description: 'Explore smoky Nigerian favourites, order for delivery or pickup, or preview a reservation at Red Flames.',
  icons: BRAND.logo,
  openGraph: { title: BRAND.name, description: BRAND.tagline, type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NG"><body className={`${display.variable} ${body.variable}`}>
    <CartProvider>
      <RevealOnView />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div data-reveal><Link href={STOREFRONT_HREF} aria-label="Red Flames home"><Wordmark /></Link><p>{BRAND.tagline}</p></div>
          <div data-reveal><h2>Visit us</h2><p>{BRAND.address}</p><p>{BRAND.hours}</p></div>
          <div data-reveal><h2>Get in touch</h2><p><a href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`}>{BRAND.phone}</a></p><a className="inline-link" href={BRAND.instagram} target="_blank" rel="noreferrer"><Camera size={17} />Instagram</a></div>
        </div>
        <div className="wrap footer-bottom" data-reveal>Demo concept. Not the official Redflames website.</div>
      </footer>
      <FloatingActions />
    </CartProvider>
  </body></html>;
}
