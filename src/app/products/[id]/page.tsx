"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getProduct, Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const productId = params?.id;
  const [p, setP] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cart = useCart();

  useEffect(() => {
    if (!productId) return;
    Promise.resolve().then(() => setLoading(true));
    getProduct(productId)
      .then((x) => setP(x))
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "خطأ غير معروف"))
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) {
    return <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">جاري التحميل…</div>;
  }

  if (error) {
    return (
      <div className="ns-surface rounded-3xl p-6 text-sm text-white/80">تعذر التحميل: {error}</div>
    );
  }

  if (!p) {
    return (
      <div className="space-y-4">
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">المنتج غير موجود.</div>
        <Link href="/products" className="text-sm font-black text-white underline">
          رجوع للمنتجات
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
      <div className="ns-surface overflow-hidden rounded-3xl">
        <div className="relative aspect-[4/3] bg-white/5">
          {p.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center text-sm text-white/40">بدون صورة</div>
          )}
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <h1 className="text-3xl font-black text-white">{p.title}</h1>
          <p className="mt-2 text-sm text-white/70">SAR {p.priceSar.toFixed(2)}</p>
        </div>

        {p.description ? (
          <p className="ns-surface rounded-3xl p-5 text-sm leading-8 text-white/80">{p.description}</p>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() =>
              cart.add({ productId: p.id, title: p.title, priceSar: p.priceSar, imageUrl: p.imageUrl }, 1)
            }
            className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-black transition hover:opacity-90"
          >
            إضافة للسلة
          </button>
          <Link
            href="/cart"
            className="rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-center text-sm font-black text-white hover:bg-white/10"
          >
            عرض السلة
          </Link>
        </div>

        <p className="text-xs leading-6 text-white/50">
          ملاحظة: الدفع ببطاقة/Apple Pay يحتاج إعداد Stripe + التحقق من الدومين. التحويل البنكي خيار يدوي.
        </p>
      </div>
    </div>
  );
}

