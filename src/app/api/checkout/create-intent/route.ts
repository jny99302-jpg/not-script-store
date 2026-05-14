import { NextResponse } from "next/server";
import { getStripeServer } from "@/lib/stripe/server";
import { getAdminDb } from "@/lib/firebase/admin";

type LineIn = { productId: string; qty: number };

export async function POST(req: Request) {
  const adminDb = getAdminDb();
  const body = (await req.json().catch(() => null)) as { lines?: LineIn[] } | null;
  const lines = body?.lines?.filter((l) => l.productId && l.qty > 0) ?? [];
  if (lines.length === 0) {
    return NextResponse.json({ error: "السلة فاضية" }, { status: 400 });
  }

  const productsSnap = await Promise.all(
    lines.map(async (l) => {
      const doc = await adminDb.collection("products").doc(l.productId).get();
      return { line: l, doc };
    }),
  );

  let subtotalSar = 0;
  const normalized = productsSnap.map(({ line, doc }) => {
    if (!doc.exists) throw new Error("منتج غير موجود");
    const data = doc.data() as { title: string; priceSar: number; active?: boolean };
    if (data.active === false) throw new Error("منتج غير متاح");
    subtotalSar += Number(data.priceSar) * line.qty;
    return { ...line, title: data.title, priceSar: Number(data.priceSar) };
  });

  // Stripe يحتاج أصغر وحدة (هللات)
  const amount = Math.round(subtotalSar * 100);
  if (amount <= 0) return NextResponse.json({ error: "مبلغ غير صالح" }, { status: 400 });

  const orderRef = adminDb.collection("orders").doc();
  await orderRef.set({
    createdAt: Date.now(),
    status: "pending_payment",
    currency: "sar",
    amount,
    lines: normalized,
  });

  const stripe = getStripeServer();
  const pi = await stripe.paymentIntents.create({
    amount,
    currency: "sar",
    automatic_payment_methods: { enabled: true }, // يشمل Apple Pay حسب إعدادات Stripe
    metadata: { orderId: orderRef.id },
  });

  return NextResponse.json({ clientSecret: pi.client_secret, orderId: orderRef.id });
}
