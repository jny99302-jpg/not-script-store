"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
import { useAuthUser } from "@/lib/auth";

type OrderDoc = { amount: number; createdAt: number; status: string };
type ProductDoc = { title: string; priceSar: number; active: boolean };

export default function AdminAnalyticsPage() {
  const auth = useAuthUser();
  const [orders, setOrders] = useState<OrderDoc[] | null>(null);
  const [products, setProducts] = useState<ProductDoc[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.user || !auth.isAdmin) return;
    const db = getFirebaseDb();
    Promise.all([getDocs(collection(db, "orders")), getDocs(collection(db, "products"))])
      .then(([o, p]) => {
        setError(null);
        setOrders(o.docs.map((d) => d.data() as OrderDoc));
        setProducts(p.docs.map((d) => d.data() as ProductDoc));
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "خطأ غير معروف"));
  }, [auth.user, auth.isAdmin]);

  const stats = useMemo(() => {
    const totalOrders = orders?.length ?? 0;
    const paidOrders = (orders ?? []).filter((o) => o.status === "paid" || o.status === "succeeded").length;
    const revenue = (orders ?? [])
      .filter((o) => o.status === "paid" || o.status === "succeeded")
      .reduce((s, o) => s + (o.amount ?? 0), 0);
    const activeProducts = (products ?? []).filter((p) => p.active !== false).length;
    return { totalOrders, paidOrders, revenueSar: (revenue / 100).toFixed(2), activeProducts };
  }, [orders, products]);

  if (auth.loading) {
    return <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">جاري التحقق…</div>;
  }
  if (!auth.user) {
    return (
      <div className="ns-surface rounded-3xl p-8">
        <h2 className="text-2xl font-black text-white">تحتاج تسجيل دخول</h2>
        <Link href="/admin/login" className="mt-4 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-black text-black">
          تسجيل الدخول
        </Link>
      </div>
    );
  }
  if (!auth.isAdmin) {
    return (
      <div className="ns-surface rounded-3xl p-8">
        <h2 className="text-2xl font-black text-white">غير مصرح</h2>
        <p className="mt-2 text-sm text-white/70">عدّل قائمة الأدمن من src/config/site.ts</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-black text-white">تقارير سريعة</h2>
          <p className="mt-1 text-sm text-white/70">MVP — تقدر نوسعها لاحقًا لخصوص “150+ أمر”.</p>
        </div>
        <Link href="/admin" className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10">
          رجوع
        </Link>
      </div>

      {error ? <div className="ns-surface rounded-3xl p-6 text-sm text-white/80">خطأ: {error}</div> : null}

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { t: "كل الطلبات", v: stats.totalOrders },
          { t: "طلبات مدفوعة", v: stats.paidOrders },
          { t: "إيراد (SAR)", v: stats.revenueSar },
          { t: "منتجات مفعّلة", v: stats.activeProducts },
        ].map((x) => (
          <div key={x.t} className="ns-surface rounded-3xl p-6">
            <div className="text-xs font-bold text-white/60">{x.t}</div>
            <div className="mt-2 text-2xl font-black text-white">{x.v}</div>
          </div>
        ))}
      </div>

      <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">
        إذا تبغى نطلع لفل “Enterprise” (100+ ميزة): نضيف (صلاحيات/أدوار/كوپونات/مخزون/تقارير تفصيلية/إشعارات/Logs/موافقات).
      </div>
    </div>
  );
}

