'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND } from '@/config/brand';
import { CATEGORIES, CATEGORY_PREVIEWS, FEATURED, MENU, type Dish } from '@/data/menu';
import { useCart } from '@/context/CartContext';
import { money } from '@/lib/format';
import { DishCard, DishDetails } from './DishCard';

export function MenuBrowser({ featured = false }: { featured?: boolean }) {
  const [category, setCategory] = useState<'All' | Dish['category']>('All');
  const [query, setQuery] = useState('');
  const [pairing, setPairing] = useState<Dish[] | null>(null);
  const [selected, setSelected] = useState<Dish | null>(null);
  const { count, subtotal, change, notify } = useCart();
  const normalizedQuery = query.trim().toLowerCase();
  const terms = normalizedQuery.split(/\s+/);
  const showFeatured = featured && category === 'All' && !normalizedQuery;
  const matching = showFeatured ? FEATURED : MENU.filter(dish => (category === 'All' || dish.category === category) &&
    terms.every(term => (dish.name + ' ' + dish.description).toLowerCase().includes(term)));

  useEffect(() => {
    if (!pairing) return;
    function close(event: KeyboardEvent) { if (event.key === 'Escape') setPairing(null); }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [pairing]);

  function suggest(dish: Dish) {
    if (dish.category !== 'Rice' && dish.category !== 'Grills') return;
    const ids = dish.suggestWith ?? ['chapman', 'zobo', 'pineapple'];
    setPairing(MENU.filter(drink => ids.includes(drink.id)).slice(0, 3));
  }

  return <div className={featured ? 'menu-browser featured-browser' : 'menu-browser full-menu'}>
    {!featured && <section className="wrap menu-intro" data-reveal>
      <h1>Explore the menu.</h1>
      <p>Smoky grills, party jollof, cold drinks and something sweet.</p>
    </section>}
    <div className="filter-shell"><div className="wrap filter-bar">
      <div className="menu-tools" data-reveal>
        <div className="search-field"><Search size={18} aria-hidden="true" /><input aria-label="Search the menu" type="search" placeholder="Search the menu" value={query} onChange={event => setQuery(event.currentTarget.value)} /></div>
        {featured && <Link href="/visit#reserve" className="inline-link reserve-shortcut">Reserve a table</Link>}
      </div>
      <div className="filter-categories">
        <p className="filter-label" id="category-label" data-reveal>Categories</p>
        <div className="category-tabs" role="group" aria-labelledby="category-label">
          {(['All', ...CATEGORIES] as const).map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} data-reveal>
            {item === 'All' ? <span className="category-icon category-all">All dishes</span> : <>
              <span className="category-icon"><Image src={CATEGORY_PREVIEWS[item]} alt="" width={48} height={48} /></span>
              {item}
            </>}
          </button>)}
        </div>
      </div>
    </div></div>
    <section className={`wrap menu-results ${featured ? '' : 'last-section'}`} aria-labelledby="results-heading">
      <div className="section-heading" data-reveal>
        <div>
          <h2 id="results-heading">{showFeatured ? 'What’s popular' : category === 'All' ? 'All dishes' : category}</h2>
          {showFeatured && <p className="menu-estimate">{BRAND.deliveryEstimate} delivery · Pickup available</p>}
        </div>
        {showFeatured
          ? <Link href="/menu" className="inline-link menu-full-link">Full menu <ArrowRight size={15} aria-hidden="true" /></Link>
          : <span aria-live="polite">{matching.length} {matching.length === 1 ? 'item' : 'items'}</span>}
      </div>
      {matching.length ? <div className="dish-grid">{matching.map(dish => <DishCard dish={dish} onAdd={suggest} onDetails={() => { setPairing(null); setSelected(dish); }} key={dish.id} />)}</div>
        : <div className="empty-state" data-reveal><Search size={30} /><h3>No dishes found</h3><p>Try a different name or browse all dishes.</p><button className="button secondary" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}
    </section>
    {!!count && <div className="mini-cart"><Link href="/order" className="button primary">
      <ShoppingBag size={20} /><span>{count} {count === 1 ? 'item' : 'items'} · {money(subtotal)}</span><b>View cart</b><ArrowRight size={19} />
    </Link></div>}
    {!!pairing?.length && <aside className="pairing" aria-label="Suggested drinks" data-reveal>
      <div className="pairing-heading"><h2>Add a drink?</h2><button className="icon-button" aria-label="Close drink suggestions" onClick={() => setPairing(null)}><X size={20} /></button></div>
      {pairing.map(drink => <div className="pairing-item" key={drink.id}>
        <Image src={drink.image} alt="" width={44} height={44} />
        <div><strong>{drink.name}</strong><small>{money(drink.price)}</small></div>
        <button className="icon-button" aria-label={`Add ${drink.name} to cart`} onClick={() => { change(drink.id, 1); notify(drink.name + ' added to your cart'); setPairing(null); }}><Plus size={19} /></button>
      </div>)}
    </aside>}
    {selected && <DishDetails dish={selected} onClose={() => setSelected(null)} onAdd={suggest} />}
  </div>;
}
