'use client';

import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { useCart } from '@/context/CartContext';
import type { Dish } from '@/data/menu';
import { money } from '@/lib/format';

export function QuantityStepper({ name, quantity, onDecrease, onIncrease }: { name: string; quantity: number; onDecrease: () => void; onIncrease: () => void }) {
  return <div className="stepper" aria-label={`Quantity for ${name}`}>
    <button type="button" aria-label={`Decrease ${name} quantity`} onClick={onDecrease}><Minus size={15} /></button>
    <span>{quantity}</span>
    <button type="button" aria-label={`Increase ${name} quantity`} onClick={onIncrease} disabled={quantity >= 99}><Plus size={15} /></button>
  </div>;
}

export function DishCard({ dish, onAdd, onDetails }: { dish: Dish; onAdd?: (dish: Dish) => void; onDetails: () => void }) {
  const { quantities, change, notify, ready } = useCart();
  const quantity = quantities[dish.id] ?? 0;
  function add() {
    change(dish.id, 1);
    notify(dish.name + ' added to your cart');
    if (!quantity) onAdd?.(dish);
  }
  return <article className="dish-card" data-category={dish.category} data-reveal>
    <button type="button" className="dish-image" data-showcase={!!dish.showcaseImage} onClick={onDetails} aria-label={`View ${dish.name} details`} aria-haspopup="dialog">
      <Image src={dish.showcaseImage ?? dish.image} alt="" fill sizes="(max-width: 767px) 45vw, (max-width: 1009px) 30vw, 286px" />
      {dish.badge && <span className={`dish-badge ${dish.badge === 'Spicy' ? 'spicy' : ''}`}>{dish.badge}</span>}
    </button>
    <div className="dish-content">
      <div className="dish-category">{dish.category}</div>
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      <div className="dish-actions">
        <strong>{money(dish.price)}</strong>
        {quantity
          ? <QuantityStepper name={dish.name} quantity={quantity} onDecrease={() => { change(dish.id, -1); if (quantity === 1) notify(dish.name + ' removed'); }} onIncrease={add} />
          : <button type="button" className="dish-add" disabled={!ready} aria-label={`Add ${dish.name} to cart`} onClick={add}><Plus size={17} /><span>Add</span></button>}
      </div>
    </div>
  </article>;
}

export function DishDetails({ dish, onClose, onAdd }: { dish: Dish; onClose: () => void; onAdd: (dish: Dish) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const { quantities, change, notify, ready } = useCart();
  const inCart = quantities[dish.id] ?? 0;
  const [quantity, setQuantity] = useState(1);
  const available = 99 - inCart;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function close() {
    dialog.current?.close();
    onClose();
  }

  function add() {
    const amount = Math.min(quantity, available);
    if (amount <= 0) return;
    change(dish.id, amount);
    notify(dish.name + ' added to your cart');
    close();
    if (!inCart) onAdd(dish);
  }

  return <dialog
    className="dish-dialog" ref={dialog} aria-labelledby={title}
    onCancel={event => { event.preventDefault(); close(); }}
    onClick={event => { if (event.target === event.currentTarget) close(); }}
  >
    <div className="dish-detail" data-category={dish.category} data-reveal>
      <div className="dish-detail-image" data-showcase={!!dish.showcaseImage}>
        <Image src={dish.showcaseImage ?? dish.image} alt="" fill sizes="(max-width: 479px) 85vw, 440px" />
        <button type="button" className="icon-button close-dish" aria-label="Close dish details" onClick={close}><X size={21} /></button>
      </div>
      <div className="dish-detail-content">
        <div className="dish-category">{dish.category}</div>
        <h2 id={title}>{dish.name}</h2>
        <p>{dish.description}</p>
        <div className="dish-actions">
          <strong>{money(dish.price)}</strong>
          <QuantityStepper name={dish.name} quantity={quantity} onDecrease={() => setQuantity(value => Math.max(1, value - 1))} onIncrease={() => setQuantity(value => Math.min(Math.max(1, available), value + 1))} />
        </div>
        <button type="button" className="button stretch add-detail" disabled={!ready || !available} onClick={add}><Plus size={18} /> Add to cart · {money(dish.price * Math.min(quantity, available))}</button>
      </div>
    </div>
  </dialog>;
}
