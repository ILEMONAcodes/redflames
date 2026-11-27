import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BRAND, STOREFRONT_HREF } from '@/config/brand';
import { Wordmark } from './Wordmark';

export function EntryScreen() {
  return <section className="entry-screen" aria-labelledby="entry-title">
    <div className="entry-layout">
      <div className="entry-copy">
        <div className="entry-brand"><Wordmark /></div>
        <h1 id="entry-title">{BRAND.tagline.split(/(?<=\.)\s+/).map(line => <span key={line}>{line}</span>)}</h1>
        <Link className="button primary entry-action" href={STOREFRONT_HREF}>Get started <ArrowRight size={19} aria-hidden="true" /></Link>
      </div>
      <div className="entry-food">
        <div className="entry-orbit" aria-hidden="true" />
        <Image src={BRAND.hero} alt="Smoky jollof rice with flame-grilled chicken and fried plantain" fill preload sizes="(max-width: 767px) 100vw, 55vw" />
      </div>
    </div>
  </section>;
}
