"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";

export function CheckoutSuccessClient() {
  const sp = useSearchParams();
  const orderId = sp.get("orderId");
  const cart = useCart();

  useEffect(() => {
    cart.clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="ns-surface rounded-3xl p-8 text-center">
      <h1 className="text-2xl font-black text-white">تم استلام طلبك</h1>
      <p className="mt-2 text-sm text-white/70">
        شكرًا لك! {orderId ? `رقم الطلب: ${orderId}` : null}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/products" className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-black">
          رجوع للمنتجات
        </Link>
        <Link
          href="/"
          className="rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-black text-white hover:bg-white/10"
        >
          الرئيسية
        </Link>
      </div>
      <p className="mt-4 text-xs leading-6 text-white/50">
        لتأكيد الدفع وتحديث حالة الطلب تلقائيًا، يفضل إضافة Webhook من Stripe.
      </p>
    </div>
  );
}

