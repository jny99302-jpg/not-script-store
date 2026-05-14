"use client";

import Link from "next/link";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function ProductCard({ p }: { p: Product }) {
  const cart = useCart();
  return (
    <div className="ns-surface group overflow-hidden rounded-3xl">
      <Link href={`/products/${p.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
          {p.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.imageUrl}
              alt={p.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="grid h-full w-full place-items-center text-sm text-white/40">
              بدون صورة
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-70" />
        </div>
      </Link>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-black text-white">{p.title}</h3>
            <p className="mt-1 text-xs text-white/60">SAR {p.priceSar.toFixed(2)}</p>
          </div>
          <button
            onClick={() =>
              cart.add({ productId: p.id, title: p.title, priceSar: p.priceSar, imageUrl: p.imageUrl }, 1)
            }
            className="rounded-2xl bg-white px-3 py-2 text-xs font-black text-black transition hover:opacity-90"
          >
            إضافة للسلة
          </button>
        </div>
        {p.description ? (
          <p className="text-sm leading-7 text-white/70">{p.description}</p>
        ) : null}
      </div>
    </div>
  );
}
