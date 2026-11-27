'use client';

import { ArrowRight, CalendarDays, CheckCircle2, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useCart } from '@/context/CartContext';
import { localDate, validPhone } from '@/lib/format';
import { reservationMessage, whatsapp, type Reservation } from '@/lib/whatsapp';

const slots = Array.from({ length: 24 }, (_, i) => String(10 + Math.floor(i / 2)).padStart(2, '0') + ':' + (i % 2 ? '30' : '00'));

export function ReservationForm() {
  const { notify } = useCart();
  const [details, setDetails] = useState<Reservation | null>(null);
  const [errors, setErrors] = useState<Partial<Reservation>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (details) heading.current?.focus(); }, [details]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = {
      date: String(data.get('date') ?? ''),
      time: String(data.get('time') ?? ''),
      guests: String(data.get('guests') ?? ''),
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      note: String(data.get('note') ?? '').trim(),
    };
    const invalid: Partial<Reservation> = {};
    if (!next.date || next.date < localDate()) invalid.date = 'Choose today or a future date.';
    const now = new Date();
    if (!slots.includes(next.time)) invalid.time = 'Choose a time.';
    else if (new Date(next.date + 'T' + next.time + ':00+01:00') <= now) invalid.time = 'Choose a time in the future.';
    if (!next.guests || Number(next.guests) < 1 || Number(next.guests) > 12) invalid.guests = 'Choose your party size.';
    if (!next.name) invalid.name = 'Enter your name.';
    if (!validPhone(next.phone)) invalid.phone = 'Enter a valid phone number.';
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      notify('Check the highlighted reservation details.');
      const target = event.currentTarget.elements.namedItem(first);
      if (target instanceof HTMLElement) target.focus();
      return;
    }
    setDetails(next);
  }

  if (details) return <div className="panel reservation confirmation" id="reserve" data-reveal>
    <CheckCircle2 size={40} /><h2 ref={heading} tabIndex={-1}>Your reservation draft is ready.</h2>
    <p>{details.name} · {details.guests} {details.guests === '1' ? 'guest' : 'guests'}</p>
    <p>{new Intl.DateTimeFormat('en-NG', { dateStyle: 'long', timeZone: 'Africa/Lagos' }).format(new Date(details.date + 'T12:00:00+01:00'))} at {details.time} Lagos time</p>
    {details.note && <p>{details.note}</p>}
    <a className="button primary" href={whatsapp(reservationMessage(details))} target="_blank" rel="noreferrer"><MessageCircle size={18} />Confirm on WhatsApp</a>
    <button type="button" className="button secondary" onClick={() => setDetails(null)}>Make another reservation</button>
  </div>;

  function feedback(name: keyof Reservation) {
    return errors[name] && <span className="field-error" id={'reserve-' + name}>{errors[name]}</span>;
  }

  function field(name: keyof Reservation) {
    return { name, required: true, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? 'reserve-' + name : undefined };
  }

  return <form className="panel reservation" id="reserve" onSubmit={submit} noValidate data-reveal>
    <div className="benefit-icon"><CalendarDays size={23} /></div>
    <h2>Reserve a table</h2><p>Choose a date, time and party size to prepare your request.</p>
    <div className="field-grid">
      <label className="field">Date<input type="date" {...field('date')} />{feedback('date')}</label>
      <label className="field">Time (Lagos)<select defaultValue="" {...field('time')}><option value="" disabled>Select a time</option>{slots.map(slot => <option key={slot}>{slot}</option>)}</select>{feedback('time')}</label>
      <label className="field">Guests<select defaultValue="2" {...field('guests')}>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i ? 'guests' : 'guest'}</option>)}</select>{feedback('guests')}</label>
      <label className="field">Full name<input autoComplete="name" {...field('name')} />{feedback('name')}</label>
      <label className="field full-width">Phone number<input type="tel" autoComplete="tel" {...field('phone')} />{feedback('phone')}</label>
      <label className="field full-width">Special occasion or request (optional)<textarea name="note" rows={3} /></label>
    </div>
    <button type="submit" className="button primary stretch">Prepare reservation <ArrowRight size={18} /></button>
  </form>;
}
