'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, LockKeyhole, MessageCircle, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BRAND } from '@/config/brand';
import { useCart } from '@/context/CartContext';
import { money, validPhone } from '@/lib/format';
import { orderMessage, whatsapp, type CartLine, type Customer, type Fulfilment } from '@/lib/whatsapp';
import { QuantityStepper } from './DishCard';

type Confirmation = { type: Fulfilment; items: CartLine[]; subtotal: number; fee: number; reference?: string };

export function OrderForm() {
  const cart = useCart();
  const [type, setType] = useState<Fulfilment>('Delivery');
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const confirmationHeading = useRef<HTMLHeadingElement>(null);
  const fee = type === 'Delivery' ? BRAND.deliveryFee : 0;

  useEffect(() => { if (confirmation) confirmationHeading.current?.focus(); }, [confirmation]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const customer = {
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      address: String(data.get('address') ?? '').trim(),
      note: String(data.get('note') ?? '').trim(),
    };
    const invalid: typeof errors = {};
    if (!customer.name) invalid.name = 'Enter your name.';
    if (!validPhone(customer.phone)) invalid.phone = 'Enter a valid phone number.';
    if (type === 'Delivery' && !customer.address) invalid.address = 'Enter your delivery address.';
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      cart.notify('Check the highlighted details.');
      const target = event.currentTarget.elements.namedItem(first);
      if (target instanceof HTMLElement) target.focus();
      return;
    }
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (button?.value === 'payment') {
      dialog.current?.showModal();
      return;
    }
    window.open(whatsapp(orderMessage(customer, type, cart.items, cart.subtotal, fee)), '_blank', 'noopener,noreferrer');
    setConfirmation({ type, items: cart.items, subtotal: cart.subtotal, fee });
  }

  function pay(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dialog.current?.close();
    setConfirmation({ type, items: cart.items, subtotal: cart.subtotal, fee, reference: 'RF-' + crypto.randomUUID().slice(0, 8).toUpperCase() });
    cart.clear();
  }

  if (confirmation) return <section className="wrap page-section confirmation">
    <CheckCircle2 size={48} /><h1 ref={confirmationHeading} tabIndex={-1}>{confirmation.reference ? 'Demo order placed.' : 'Your WhatsApp draft is ready.'}</h1>
    <p>{confirmation.reference ? 'Thanks for trying Red Flames. Your demo reference is ' + confirmation.reference + '.' : 'Choose the restaurant chat in WhatsApp and send your draft to complete the handoff.'}</p>
    <div className="panel confirmation-summary" data-reveal>
      {confirmation.items.map(({ dish, quantity }) => <div className="total-row" key={dish.id}><span>{quantity} × {dish.name}</span><strong>{money(dish.price * quantity)}</strong></div>)}
      <div className="total-row"><span>Subtotal</span><strong>{money(confirmation.subtotal)}</strong></div>
      <div className="total-row"><span>Delivery fee</span><strong>{money(confirmation.fee)}</strong></div>
      <div className="total-row grand"><span>Total</span><strong>{money(confirmation.subtotal + confirmation.fee)}</strong></div>
      <p>{confirmation.type} estimate · {confirmation.type === 'Delivery' ? BRAND.deliveryEstimate : BRAND.pickupEstimate}</p>
    </div>
    <Link className="button primary" href="/menu">Back to the menu <ArrowRight size={17} /></Link>
  </section>;

  return <section className="wrap page-section">
    <Link className="inline-link back-link" href="/menu"><ArrowLeft size={17} />Back to menu</Link>
    <div className="page-heading" data-reveal><h1>Your order.</h1><p>Review your bag and choose how you’d like to get your food.</p></div>
    {!cart.ready ? <div className="panel" role="status">Loading your cart…</div> : !cart.count ? <div className="empty-state panel" data-reveal><ShoppingBag size={34} /><h2>Your cart is empty</h2><p>Find something you like and add it to your cart.</p><Link className="button primary" href="/menu">Browse the menu <ArrowRight size={18} /></Link></div> :
      <div className="checkout-grid">
        <div className="panel"><h2 data-reveal>In your bag</h2>
          <ul className="cart-items">{cart.items.map(({ dish, quantity }) => <li key={dish.id} data-reveal>
            <Image src={dish.image} alt={dish.name} width={72} height={72} />
            <div className="cart-dish"><h3>{dish.name}</h3><p>{money(dish.price * quantity)}</p></div>
            <QuantityStepper name={dish.name} quantity={quantity} onDecrease={() => { cart.change(dish.id, -1); if (quantity === 1) cart.notify(dish.name + ' removed'); }} onIncrease={() => cart.change(dish.id, 1)} />
            <button type="button" className="icon-button remove" aria-label={`Remove ${dish.name}`} onClick={() => { cart.remove(dish.id); cart.notify(dish.name + ' removed'); }}><Trash2 size={17} /></button>
          </li>)}</ul>
          <div className="total-row grand"><span>Subtotal</span><strong>{money(cart.subtotal)}</strong></div>
        </div>
        <form className="panel checkout-form" onSubmit={submit} noValidate data-reveal>
          <h2>Delivery or pickup?</h2>
          <fieldset className="segmented"><legend className="sr-only">Fulfilment method</legend>
            {(['Delivery', 'Pickup'] as const).map(option => <label key={option}>
              <input type="radio" name="fulfilment" checked={type === option} onChange={() => { setType(option); setErrors(current => ({ ...current, address: undefined })); }} />
              {option === 'Delivery' ? <Truck size={17} /> : <ShoppingBag size={17} />}{option}
            </label>)}
          </fieldset>
          <div className="field-grid">
            <Field name="name" label="Full name" autoComplete="name" error={errors.name} />
            <Field name="phone" label="Phone number" autoComplete="tel" type="tel" error={errors.phone} />
            <div className="full-width delivery-fields" hidden={type !== 'Delivery'}>
              <Field name="address" label="Delivery address" autoComplete="street-address" error={errors.address} disabled={type !== 'Delivery'} />
              <label className="field">Delivery note (optional)<textarea name="note" rows={2} disabled={type !== 'Delivery'} /></label>
            </div>
          </div>
          <div className="summary">
            <h2>Order summary</h2>
            <div className="total-row"><span>Subtotal</span><strong>{money(cart.subtotal)}</strong></div>
            <div className="total-row"><span>Delivery fee</span><strong>{type === 'Pickup' ? 'Free' : money(fee)}</strong></div>
            <div className="total-row grand"><span>Total</span><strong>{money(cart.subtotal + fee)}</strong></div>
          </div>
          <button type="submit" value="whatsapp" className="button primary stretch"><MessageCircle size={19} />Send order via WhatsApp</button>
          <button type="submit" value="payment" className="button secondary stretch"><CreditCard size={19} />Pay online</button>
          <p className="fine-print">Demo only. No payment is taken.</p>
        </form>
      </div>}
    <dialog ref={dialog} className="payment-dialog" aria-labelledby="payment-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <form onSubmit={pay} data-reveal>
        <div className="pairing-heading"><LockKeyhole size={23} /><button type="button" className="icon-button" aria-label="Close payment" onClick={() => dialog.current?.close()}><X size={21} /></button></div>
        <h2 id="payment-title">Secure checkout</h2><p>Paystack demo · Demo only. No payment is taken.</p>
        <label className="field">Sample card number<input value="4084 0840 8408 4081" readOnly /></label>
        <div className="field-grid"><label className="field">Expiry<input value="12 / 30" readOnly /></label><label className="field">Security code<input value="123" readOnly /></label></div>
        <button type="submit" className="button primary stretch">Pay {money(cart.subtotal + fee)} <ArrowRight size={18} /></button>
      </form>
    </dialog>
  </section>;
}

function Field({ name, label, autoComplete, type = 'text', error, disabled }: { name: string; label: string; autoComplete: string; type?: string; error?: string; disabled?: boolean }) {
  return <label className="field">{label}
    <input name={name} type={type} autoComplete={autoComplete} required={!disabled} disabled={disabled} aria-invalid={!!error} aria-describedby={error ? name + '-error' : undefined} />
    {error && <span className="field-error" id={name + '-error'}>{error}</span>}
  </label>;
}
