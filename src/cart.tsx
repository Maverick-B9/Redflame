import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Product } from './data';

export interface CartLine {
  id: string;
  product: Product;
  variantTitle: string;
  merchandiseId: string;
  price: number;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  add: (product: Product, variantTitle: string, qty?: number) => void;
  setQty: (index: number, delta: number) => void;
  removeAt: (index: number) => void;
  clear: () => void;
  checkoutUrl: string;
}

const CartContext = createContext<CartContextValue>(null!);
export const useCart = () => useContext(CartContext);

const STORAGE_KEY = 'rf-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(raw)) {
        return raw.filter(
          (l): l is CartLine =>
            Boolean(l && l.product && typeof l.price === 'number' && typeof l.qty === 'number')
        );
      }
      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore storage errors */
    }
  }, [lines]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.qty * l.price, 0);
    return {
      lines,
      count,
      subtotal,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      add: (product, variantTitle, qty = 1) => {
        const variant =
          product.variants.find((v) => v.title === variantTitle) ?? product.variants[0];
        if (!variant) return;
        setLines((prev) => {
          const idx = prev.findIndex(
            (l) => l.product.handle === product.handle && l.variantTitle === variant.title
          );
          if (idx >= 0) {
            return prev.map((l, i) => (i === idx ? { ...l, qty: l.qty + qty } : l));
          }
          return [
            ...prev,
            {
              id: `${product.handle}:${variant.title}`,
              product,
              variantTitle: variant.title,
              merchandiseId: variant.id,
              price: variant.price,
              qty,
            },
          ];
        });
        setDrawerOpen(true);
      },
      setQty: (index, delta) => {
        setLines((prev) =>
          prev.flatMap((l, i) => {
            if (i !== index) return [l];
            const next = l.qty + delta;
            return next < 1 ? [] : [{ ...l, qty: next }];
          })
        );
      },
      removeAt: (index) => {
        setLines((prev) => prev.filter((_, i) => i !== index));
      },
      clear: () => setLines([]),
      checkoutUrl: '/cart?checkout=1',
    };
  }, [lines, drawerOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
