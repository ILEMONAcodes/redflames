import type { Metadata } from 'next';
import { MenuBrowser } from '@/components/MenuBrowser';

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Browse Red Flames jollof, charcoal grills, cold drinks and desserts.',
  openGraph: { title: 'Red Flames Menu', description: 'Explore Nigerian kitchen favourites and build your order.' },
};

export default function MenuPage() {
  return <MenuBrowser />;
}
