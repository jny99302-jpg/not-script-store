"use client";

import { useEffect } from "react";
import { CartProvider } from "@/lib/cart";

export function AppProviders({ children }: { children: React.ReactNode }) {
  // تفعيل cursor FX عالميًا
  useEffect(() => {
    document.body.classList.add("has-cursor-fx");
    return () => document.body.classList.remove("has-cursor-fx");
  }, []);

  return <CartProvider>{children}</CartProvider>;
}

