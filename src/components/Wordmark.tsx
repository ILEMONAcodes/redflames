import Image from 'next/image';
import { BRAND } from '@/config/brand';

export function Wordmark() {
  return <span className="wordmark"><Image src={BRAND.logo} width={49} height={64} alt="" />{BRAND.name}</span>;
}
