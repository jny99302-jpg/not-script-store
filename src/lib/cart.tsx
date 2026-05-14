"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = {
  productId: string;
  title: string;
  priceSar: number;
  imageUrl?: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
  subtotalSar: number;
};

const CartContext = createContext<CartState | null>(null);
const STORAGE_KEY = "not-script:cart:v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        Promise.resolve().then(() => setLines(parsed));
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // ignore
    }
  }, [lines]);

  const api = useMemo<CartState>(() => {
    const add: CartState["add"] = (line, qty = 1) => {
      setLines((prev) => {
        const i = prev.findIndex((x) => x.productId === line.productId);
        if (i >= 0) {
          const next = [...prev];
          next[i] = { ...next[i], qty: next[i].qty + qty };
          return next;
        }
        return [...prev, { ...line, qty }];
      });
    };

    const remove: CartState["remove"] = (productId) =>
      setLines((prev) => prev.filter((x) => x.productId !== productId));

    const setQty: CartState["setQty"] = (productId, qty) =>
      setLines((prev) =>
        prev
          .map((x) => (x.productId === productId ? { ...x, qty } : x))
          .filter((x) => x.qty > 0),
      );

    const clear: CartState["clear"] = () => setLines([]);

    const subtotalSar = lines.reduce((sum, x) => sum + x.priceSar * x.qty, 0);

    return { lines, add, remove, setQty, clear, subtotalSar };
  }, [lines]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

