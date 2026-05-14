"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const cart = useCart();

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">السلة</h2>
          <p className="mt-1 text-sm text-white/70">راجع طلبك قبل الدفع/الإرسال.</p>
        </div>
        <button
          onClick={() => cart.clear()}
          className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10"
        >
          مسح السلة
        </button>
      </div>

      {cart.lines.length === 0 ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">
          السلة فاضية. <Link className="font-black text-white underline" href="/products">روح للمنتجات</Link>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-3">
            {cart.lines.map((l) => (
              <div key={l.productId} className="ns-surface flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden rounded-2xl bg-white/5">
                    {l.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={l.imageUrl} alt={l.title} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div>
                    <div className="font-black text-white">{l.title}</div>
                    <div className="text-xs text-white/60">SAR {l.priceSar.toFixed(2)}</div>
                  </div>
                </div>

                <div className="flex flex-1 items-center justify-between gap-3 sm:justify-end">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => cart.setQty(l.productId, l.qty - 1)}
                      className="h-9 w-9 rounded-xl border border-white/15 bg-white/5 text-white"
                    >
                      −
                    </button>
                    <div className="min-w-10 text-center text-sm font-black text-white">{l.qty}</div>
                    <button
                      onClick={() => cart.setQty(l.productId, l.qty + 1)}
                      className="h-9 w-9 rounded-xl border border-white/15 bg-white/5 text-white"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => cart.remove(l.productId)}
                    className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-black text-white"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="ns-surface h-fit rounded-3xl p-6">
            <div className="flex items-center justify-between text-sm text-white/80">
              <span>المجموع</span>
              <span className="font-black text-white">SAR {cart.subtotalSar.toFixed(2)}</span>
            </div>
            <Link
              href="/checkout"
              className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-black text-black transition hover:opacity-90"
            >
              متابعة للدفع/الطلب
            </Link>
            <p className="mt-3 text-xs leading-6 text-white/50">
              منتجاتك “بدون شحن” حسب طلبك (رقمي/استلام).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

