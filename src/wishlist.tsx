import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

interface WishlistContextValue {
  handles: string[];
  has: (handle: string) => boolean;
  toggle: (handle: string) => void;
  count: number;
}

const WishlistContext = createContext<WishlistContextValue>(null!);
export const useWishlist = () => useContext(WishlistContext);

const STORAGE_KEY = 'rf-wishlist';

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [handles, setHandles] = useState<string[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(handles));
    } catch {
      /* ignore */
    }
  }, [handles]);

  const value = useMemo<WishlistContextValue>(
    () => ({
      handles,
      count: handles.length,
      has: (h) => handles.includes(h),
      toggle: (h) =>
        setHandles((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h])),
    }),
    [handles]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
