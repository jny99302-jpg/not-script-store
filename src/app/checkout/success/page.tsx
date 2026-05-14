import { Suspense } from "react";
import { CheckoutSuccessClient } from "@/app/checkout/success/Client";

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="ns-surface rounded-3xl p-6 text-sm text-white/70">جاري التحميل…</div>}>
      <CheckoutSuccessClient />
    </Suspense>
  );
}
