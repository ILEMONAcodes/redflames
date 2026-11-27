import type { Config } from 'tailwindcss';
import { BRAND } from './src/config/brand';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: { colors: BRAND.colors } },
} satisfies Config;
