'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, Menu, ShoppingBag, X } from 'lucide-react';
import { STOREFRONT_HREF } from '@/config/brand';
import { useCart } from '@/context/CartContext';
import { whatsapp } from '@/lib/whatsapp';
import { Wordmark } from './Wordmark';

const links = [['Home', '/'], ['Menu', '/menu'], ['Order', '/order'], ['Visit', '/visit']];

export function Header() {
  const path = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href={STOREFRONT_HREF} aria-label="Red Flames home" onClick={() => setOpen(false)}><Wordmark /></Link>
        <nav aria-label="Primary" className={open ? 'nav open' : 'nav'} id="site-nav">
          {links.map(([name, uri]) => <Link href={uri === '/' ? STOREFRONT_HREF : uri} key={uri} aria-current={path === uri ? 'page' : undefined} onClick={() => setOpen(false)}>{name}</Link>)}
        </nav>
        <div className="header-actions">
          <Link className="bag-link" href="/order" aria-label={`Cart, ${count} items`} onClick={() => setOpen(false)}><ShoppingBag size={19} strokeWidth={1.65} aria-hidden="true" /><span>Cart</span><b>{count}</b></Link>
          <button type="button" className="icon-button nav-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? <X size={22} strokeWidth={1.65} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.65} aria-hidden="true" />}</button>
        </div>
      </div>
    </header>
  );
}

export function FloatingActions() {
  const path = usePathname();
  const showOrder = path !== '/menu' && path !== '/order';
  return <>
    {showOrder && <div className="mobile-order"><Link className="button primary" href="/menu">Order now <ArrowRight size={18} /></Link></div>}
    <a className={`whatsapp-float ${showOrder ? 'above-order' : ''} ${path === '/menu' ? 'above-cart' : ''}`} href={whatsapp('Hi Red Flames!')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <Image src="/images/whatsapp-white.svg" alt="" width={25} height={25} />
    </a>
  </>;
}
