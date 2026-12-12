"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useCatalogue } from "@/components/catalogue/CatalogueProvider";

export type CartLine = {
  productId: string;
  qty: number;
  note: string;
};

type CartValue = {
  lines: CartLine[];
  /** False until the cart has been read from localStorage. */
  ready: boolean;
  /** Number of distinct products in the cart. */
  count: number;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  setNote: (productId: string, note: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

export const CART_STORAGE_KEY = "proline-cart-v1";
export const MAX_QTY = 999;
export const MAX_NOTE = 300;

export const clampQty = (n: number) =>
  Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1));

function readStoredLines(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const lines: CartLine[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      const { productId, qty, note } = item as Record<string, unknown>;
      if (typeof productId !== "string" || seen.has(productId)) continue;
      // Lines for products that are no longer listed stay in the cart and are shown as unavailable.
      seen.add(productId);
      lines.push({
        productId,
        qty: clampQty(Number(qty)),
        note: typeof note === "string" ? note.slice(0, MAX_NOTE) : "",
      });
    }
    return lines;
  } catch {
    return [];
  }
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { findProduct } = useCatalogue();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(readStoredLines());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage unavailable (for example private browsing). The cart still works for this visit.
    }
  }, [lines, ready]);

  const add = useCallback(
    (productId: string, qty = 1) => {
      // Only products listed in the live catalogue (or seed data before it loads) can be added.
      if (!findProduct(productId)) return;
      setLines((prev) => {
        const exists = prev.some((l) => l.productId === productId);
        if (exists) {
          return prev.map((l) =>
            l.productId === productId ? { ...l, qty: clampQty(l.qty + qty) } : l,
          );
        }
        return [...prev, { productId, qty: clampQty(qty), note: "" }];
      });
    },
    [findProduct],
  );

  const setQty = useCallback((productId: string, qty: number) => {
    setLines((prev) =>
      prev.map((l) =>
        l.productId === productId ? { ...l, qty: clampQty(qty) } : l,
      ),
    );
  }, []);

  const setNote = useCallback((productId: string, note: string) => {
    setLines((prev) =>
      prev.map((l) =>
        l.productId === productId ? { ...l, note: note.slice(0, MAX_NOTE) } : l,
      ),
    );
  }, []);

  const remove = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartValue>(
    () => ({
      lines,
      ready,
      count: lines.length,
      add,
      setQty,
      setNote,
      remove,
      clear,
    }),
    [lines, ready, add, setQty, setNote, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
