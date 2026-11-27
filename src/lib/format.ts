import { BRAND } from '@/config/brand';

export const money = (amount: number) => BRAND.currency + amount.toLocaleString('en-NG');
export const validPhone = (phone: string) => /^\+?\d{10,15}$/.test(phone.replace(/[\s()-]/g, ''));
export const directions = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(BRAND.address);
export const localDate = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos' }).format(new Date());
