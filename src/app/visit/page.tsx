import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, ChevronDown, Clock3, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, COPY } from '@/config/brand';
import { ReservationForm } from '@/components/ReservationForm';
import { directions } from '@/lib/format';
import { whatsapp } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Visit & Reserve',
  description: 'Plan a meal at Red Flames, find directions and preview a table reservation.',
  openGraph: { title: 'Visit Red Flames', description: 'Find our hours and plan your next visit.' },
};

export default function VisitPage() {
  return <>
    <section className="wrap page-intro">
      <div className="menu-banner visit-banner" data-reveal><Image src={BRAND.dining} alt="" fill preload sizes="(max-width: 767px) 100vw, 1200px" /><div><h1>Come hungry.</h1><p>Plan a meal with the people you like to share it with.</p></div></div>
    </section>
    <section className="wrap visit-grid content-section">
      <ReservationForm />
      <div className="panel find-panel" data-reveal>
        <h2>Find us</h2>
        {BRAND.mapEmbedUrl ? <iframe className="map" src={BRAND.mapEmbedUrl} title="Map to Red Flames" loading="lazy" /> :
          <div className="map map-placeholder"><MapPin size={32} /><span>Restaurant map placeholder</span></div>}
        <div className="find-detail"><MapPin size={18} />{BRAND.address}</div>
        <div className="find-detail"><Clock3 size={18} />{BRAND.hours}</div>
        <a href={directions} className="button secondary stretch" target="_blank" rel="noreferrer">Get directions <ArrowRight size={17} /></a>
        <div className="contact-links">
          <a className="inline-link" href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`}><Phone size={17} />{BRAND.phone}</a>
          <a className="inline-link" href={whatsapp('Hi Red Flames!')} target="_blank" rel="noreferrer"><MessageCircle size={17} />WhatsApp</a>
        </div>
      </div>
    </section>
    <section className="wrap content-section last-section faq">
      <h2 data-reveal>Frequently asked questions</h2>
      {COPY.faq.map(([question, answer]) => <details key={question} data-reveal><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}
    </section>
  </>;
}
