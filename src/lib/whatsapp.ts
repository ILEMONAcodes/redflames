import { BRAND } from '@/config/brand';
import type { Dish } from '@/data/menu';
import { money } from './format';

export type CartLine = { dish: Dish; quantity: number };
export type Fulfilment = 'Delivery' | 'Pickup';
export type Customer = { name: string; phone: string; address: string; note: string };
export type Reservation = { date: string; time: string; guests: string; name: string; phone: string; note: string };

export function whatsapp(message = '') {
  const number: string = BRAND.whatsappNumber;
  const recipient = /^\d{8,15}$/.test(number) ? number : '';
  return 'https://wa.me/' + recipient + (message ? '?text=' + encodeURIComponent(message) : '');
}

export function orderMessage(customer: Customer, type: Fulfilment, items: CartLine[], subtotal: number, fee: number) {
  return [
    'New order from ' + BRAND.name + ' website', '',
    'Name: ' + customer.name, 'Phone: ' + customer.phone, 'Type: ' + type,
    ...(type === 'Delivery' ? ['Address: ' + customer.address, ...(customer.note ? ['Delivery note: ' + customer.note] : [])] : []),
    '', 'Items:', ...items.map(({ dish, quantity }) => '- ' + quantity + ' x ' + dish.name + ': ' + money(dish.price * quantity)),
    '', 'Subtotal: ' + money(subtotal), 'Delivery: ' + money(fee), 'Total: ' + money(subtotal + fee),
  ].join('\n');
}

export function reservationMessage(details: Reservation) {
  return [
    'Table reservation at ' + BRAND.name, '',
    'Name: ' + details.name, 'Phone: ' + details.phone, 'Date: ' + details.date,
    'Time (Lagos): ' + details.time, 'Guests: ' + details.guests,
    ...(details.note ? ['Request: ' + details.note] : []),
  ].join('\n');
}
