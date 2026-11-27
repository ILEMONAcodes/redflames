import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Flame, MapPin } from 'lucide-react';
import { BRAND, COPY } from '@/config/brand';
import { EntryScreen } from '@/components/EntryScreen';
import { FeaturedReel } from '@/components/FeaturedReel';
import { MenuBrowser } from '@/components/MenuBrowser';
import { ReviewBanner } from '@/components/ReviewBanner';
import { directions } from '@/lib/format';

export default async function Home({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  if ((await searchParams).view !== 'home') return <EntryScreen />;

  return <>
    <FeaturedReel />

    <section className="home-menu" id="kitchen" aria-label="Browse the Red Flames kitchen">
      <MenuBrowser featured />
    </section>

    <section className="wrap content-section" aria-labelledby="experience-title">
      <div className="experience">
        <div className="experience-copy" data-reveal>
          <p className="eyebrow"><Flame size={16} /> The Red Flames experience</p>
          <h2 id="experience-title">Pull up a chair.</h2>
          <p>{COPY.story}</p>
          <Link href="/visit#reserve" className="button primary">Reserve a table <ArrowRight size={18} /></Link>
        </div>
        <a className="experience-photo" href={BRAND.diningPost} target="_blank" rel="noreferrer" aria-label="View the original Red Flames photo on Instagram" data-reveal>
          <Image src={BRAND.dining} alt="Waffles, eggs and a spread of dishes on a Red Flames table" fill sizes="(max-width: 767px) 90vw, 620px" />
        </a>
      </div>
    </section>

    <ReviewBanner reviews={COPY.reviews} />

    <section className="wrap content-section last-section"><div className="visit-strip" data-reveal>
      <div className="visit-location"><MapPin size={27} /><div><h2>Come visit us</h2><p>{BRAND.address} · {BRAND.hours}</p></div></div>
      <a href={directions} className="button primary" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={18} /></a>
    </div></section>
  </>;
}
