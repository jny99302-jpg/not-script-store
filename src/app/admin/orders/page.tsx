"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
import { useAuthUser } from "@/lib/auth";

type OrderDoc = {
  createdAt: number;
  status: string;
  currency: string;
  amount: number; // هللات
  lines?: Array<{ title: string; qty: number; priceSar: number }>;
};

function fmtSarFromHalalah(amount: number) {
  return (amount / 100).toFixed(2);
}

export default function AdminOrdersPage() {
  const auth = useAuthUser();
  const [items, setItems] = useState<Array<{ id: string } & OrderDoc> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.user || !auth.isAdmin) return;
    const firebaseDb = getFirebaseDb();
    getDocs(query(collection(firebaseDb, "orders"), orderBy("createdAt", "desc")))
      .then((snap) => {
        setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as OrderDoc) })));
        setError(null);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "خطأ غير معروف"));
  }, [auth.user, auth.isAdmin]);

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
          <h2 className="text-2xl font-black text-white">الطلبات</h2>
          <p className="mt-1 text-sm text-white/70">عرض سريع لحالات الطلبات والمدفوعات.</p>
        </div>
        <Link href="/admin" className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10">
          رجوع
        </Link>
      </div>

      {error ? <div className="ns-surface rounded-3xl p-6 text-sm text-white/80">خطأ: {error}</div> : null}

      {!items ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">جاري التحميل…</div>
      ) : items.length === 0 ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">لا توجد طلبات حتى الآن.</div>
      ) : (
        <div className="grid gap-4">
          {items.map((o) => (
            <div key={o.id} className="ns-surface rounded-3xl p-5">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div className="text-sm text-white/80">
                  <span className="font-black text-white">#{o.id}</span>{" "}
                  <span className="text-white/50">•</span>{" "}
                  <span className="text-white/70">{new Date(o.createdAt).toLocaleString("ar-SA")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-black text-white">
                    {o.status}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-black">
                    SAR {fmtSarFromHalalah(o.amount)}
                  </span>
                </div>
              </div>
              {o.lines?.length ? (
                <div className="mt-3 space-y-1 text-sm text-white/70">
                  {o.lines.slice(0, 4).map((l, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2">
                      <span className="truncate">
                        {l.title} × {l.qty}
                      </span>
                      <span className="whitespace-nowrap">SAR {(l.priceSar * l.qty).toFixed(2)}</span>
                    </div>
                  ))}
                  {o.lines.length > 4 ? <div className="text-xs text-white/50">…</div> : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

