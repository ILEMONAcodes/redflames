'use client';

import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from 'react';
import { MENU } from '@/data/menu';
import type { CartLine } from '@/lib/whatsapp';

type Quantities = Record<string, number>;
type CartAction = { type: 'load'; quantities: Quantities } | { type: 'change'; id: string; delta: number } | { type: 'remove'; id: string } | { type: 'clear' };
const KEY = 'redflames-cart-v1';

function reducer(state: { quantities: Quantities; ready: boolean }, action: CartAction) {
  switch (action.type) {
    case 'load': return { quantities: action.quantities, ready: true };
    case 'clear': return { ...state, quantities: {} };
    case 'remove': return { ...state, quantities: { ...state.quantities, [action.id]: 0 } };
    case 'change': {
      const quantity = Math.min(99, Math.max(0, (state.quantities[action.id] ?? 0) + action.delta));
      return { ...state, quantities: { ...state.quantities, [action.id]: quantity } };
    }
  }
}

const CartContext = createContext<{
  items: CartLine[];
  count: number;
  subtotal: number;
  ready: boolean;
  quantities: Quantities;
  change: (id: string, delta: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  notify: (message: string) => void;
} | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [{ quantities, ready }, dispatch] = useReducer(reducer, { quantities: {}, ready: false });
  const [toast, setToast] = useState<{ message: string } | null>(null);

  useEffect(() => {
    let quantities: Quantities = {};
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
      if (saved && typeof saved === 'object') {
        const values = saved as Record<string, unknown>;
        quantities = Object.fromEntries(MENU.flatMap(({ id }) => {
          const value = values[id];
          return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? [[id, Math.min(value, 99)]] : [];
        }));
      }
    } catch {}
    dispatch({ type: 'load', quantities });
  }, []);

  useEffect(() => {
    if (ready) {
      try { localStorage.setItem(KEY, JSON.stringify(quantities)); } catch {}
    }
  }, [quantities, ready]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3100);
    return () => clearTimeout(timer);
  }, [toast]);

  const items = MENU.flatMap(dish => quantities[dish.id] ? [{ dish, quantity: quantities[dish.id] }] : []);
  const count = items.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = items.reduce((sum, { dish, quantity }) => sum + dish.price * quantity, 0);
  const notify = (message: string) => setToast({ message });

  return (
    <CartContext.Provider value={{
      items, count, subtotal, ready, quantities, notify,
      change: (id, delta) => dispatch({ type: 'change', id, delta }),
      remove: id => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
    }}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toast && <span className="toast">{toast.message}</span>}
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart requires a CartProvider');
  return cart;
}
