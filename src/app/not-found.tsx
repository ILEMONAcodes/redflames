import Link from 'next/link';

export default function NotFound() {
  return <section className="wrap page-section confirmation" data-reveal><h1>Page unavailable</h1><p>Visit the menu to see what’s cooking.</p><Link href="/menu" className="button primary">Browse the menu</Link></section>;
}
