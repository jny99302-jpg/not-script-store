"use client";

import { useEffect, useState } from "react";
import { listProducts, Product } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";

export default function ProductsPage() {
  const [items, setItems] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listProducts()
      .then((p) => setItems(p.filter((x) => x.active !== false)))
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "خطأ غير معروف"));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-black text-white">المنتجات</h2>
          <p className="mt-1 text-sm text-white/70">أضف منتجاتك من لوحة التحكم.</p>
        </div>
        <Link
          href="/admin"
          className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10"
        >
          لوحة التحكم
        </Link>
      </div>

      {error ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/80">
          تعذر تحميل المنتجات: {error}
        </div>
      ) : null}

      {!items ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">جاري التحميل…</div>
      ) : items.length === 0 ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">
          ما فيه منتجات الآن. ادخل لوحة التحكم وأضف أول منتج.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}

