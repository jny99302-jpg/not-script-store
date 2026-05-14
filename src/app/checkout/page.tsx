"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useCart } from "@/lib/cart";
import { siteConfig } from "@/config/site";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "");

function PayForm({ orderId }: { orderId: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const onPay = async () => {
    if (!stripe || !elements) return;
    setLoading(true);
    setMsg(null);
    const res = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success?orderId=${encodeURIComponent(orderId)}`,
      },
    });
    if (res.error) setMsg(res.error.message ?? "فشل الدفع");
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <PaymentElement />
      <button
        onClick={onPay}
        disabled={!stripe || loading}
        className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-black text-black disabled:opacity-60"
      >
        {loading ? "جاري تأكيد الدفع…" : "ادفع الآن"}
      </button>
      {msg ? <div className="text-sm text-white/80">{msg}</div> : null}
      <p className="text-xs leading-6 text-white/50">
        Apple Pay يظهر تلقائيًا إذا كان حساب Stripe مفعّل + الدومين مُتحقق.
      </p>
    </div>
  );
}

export default function CheckoutPage() {
  const cart = useCart();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [mode, setMode] = useState<"stripe" | "bank">("stripe");
  const [error, setError] = useState<string | null>(null);

  const linesPayload = useMemo(
    () => cart.lines.map((l) => ({ productId: l.productId, qty: l.qty })),
    [cart.lines],
  );

  useEffect(() => {
    Promise.resolve().then(() => {
      setClientSecret(null);
      setOrderId(null);
      setError(null);
    });
  }, [mode]);

  useEffect(() => {
    if (mode !== "stripe") return;
    if (cart.lines.length === 0) return;
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      Promise.resolve().then(() => {
        setError("لا يوجد NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY في env");
      });
      return;
    }

    fetch("/api/checkout/create-intent", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ lines: linesPayload }),
    })
      .then(async (r) => {
        const json = (await r.json()) as { clientSecret?: string; orderId?: string; error?: string };
        if (!r.ok) throw new Error(json.error ?? "فشل إنشاء طلب الدفع");
        if (!json.clientSecret || !json.orderId) throw new Error("استجابة غير مكتملة");
        setClientSecret(json.clientSecret);
        setOrderId(json.orderId);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "خطأ غير معروف"));
  }, [mode, cart.lines.length, linesPayload]);

  if (cart.lines.length === 0) {
    return (
      <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">
        السلة فاضية. <Link className="font-black text-white underline" href="/products">روح للمنتجات</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-black text-white">الدفع / الطلب</h2>

        <div className="ns-surface rounded-3xl p-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setMode("stripe")}
              className={[
                "rounded-2xl px-4 py-3 text-sm font-black transition",
                mode === "stripe" ? "bg-white text-black" : "bg-white/5 text-white hover:bg-white/10",
              ].join(" ")}
            >
              Visa / Apple Pay
            </button>
            <button
              onClick={() => setMode("bank")}
              className={[
                "rounded-2xl px-4 py-3 text-sm font-black transition",
                mode === "bank" ? "bg-white text-black" : "bg-white/5 text-white hover:bg-white/10",
              ].join(" ")}
            >
              تحويل بنكي
            </button>
          </div>
        </div>

        {mode === "bank" ? (
          <div className="ns-surface rounded-3xl p-6">
            <h3 className="text-lg font-black text-white">تحويل بنكي (يدوي)</h3>
            <p className="mt-2 text-sm leading-7 text-white/70">
              ضع بيانات الحساب البنكي هنا، وبعد التحويل يرسل العميل رقم العملية على واتساب/إيميل.
            </p>
            <div className="mt-4 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm text-white/80">
              IBAN: {siteConfig.bankTransfer.iban} <br />
              الاسم: {siteConfig.bankTransfer.beneficiaryName} <br />
              واتساب: {siteConfig.contact.whatsapp}
            </div>
            <p className="mt-3 text-xs text-white/60">{siteConfig.bankTransfer.note}</p>
            <p className="mt-3 text-xs text-white/50">
              تقدر نضيف رفع إيصال + متابعة حالة الطلب لاحقًا.
            </p>
          </div>
        ) : (
          <div className="ns-surface rounded-3xl p-6">
            {error ? <div className="mb-4 text-sm text-white/80">خطأ: {error}</div> : null}
            {!clientSecret || !orderId ? (
              <div className="text-sm text-white/70">تجهيز الدفع…</div>
            ) : (
              <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: "night" } }}>
                <PayForm orderId={orderId} />
              </Elements>
            )}
          </div>
        )}
      </div>

      <div className="ns-surface h-fit rounded-3xl p-6">
        <h3 className="text-base font-black text-white">ملخص</h3>
        <div className="mt-3 space-y-2 text-sm text-white/80">
          {cart.lines.map((l) => (
            <div key={l.productId} className="flex items-center justify-between gap-2">
              <span className="truncate">
                {l.title} × {l.qty}
              </span>
              <span className="whitespace-nowrap">SAR {(l.priceSar * l.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="mt-3 border-t border-white/10 pt-3 flex items-center justify-between font-black text-white">
            <span>المجموع</span>
            <span>SAR {cart.subtotalSar.toFixed(2)}</span>
          </div>
        </div>
        <Link
          href="/cart"
          className="mt-4 inline-flex w-full items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-black text-white hover:bg-white/10"
        >
          تعديل السلة
        </Link>
      </div>
    </div>
  );
}
