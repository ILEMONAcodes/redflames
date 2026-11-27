import type { Metadata } from 'next';
import { OrderForm } from '@/components/OrderForm';

export const metadata: Metadata = {
  title: 'Order',
  description: 'Review your Red Flames order and choose delivery or pickup.',
  openGraph: { title: 'Order from Red Flames', description: 'Review your bag and preview checkout.' },
};

export default function OrderPage() {
  return <OrderForm />;
}
