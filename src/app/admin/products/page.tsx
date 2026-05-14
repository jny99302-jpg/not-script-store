"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
import { useAuthUser } from "@/lib/auth";

type AdminProduct = {
  id: string;
  title: string;
  priceSar: number;
  active: boolean;
  imageUrl?: string;
  createdAt?: number;
};

export default function AdminProductsPage() {
  const auth = useAuthUser();
  const [items, setItems] = useState<AdminProduct[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.user || !auth.isAdmin) return;
    const firebaseDb = getFirebaseDb();
    getDocs(query(collection(firebaseDb, "products"), orderBy("createdAt", "desc")))
      .then((snap) => {
        setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AdminProduct, "id">) })));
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
        <p className="mt-2 text-sm text-white/70">أضف إيميلك في NEXT_PUBLIC_ADMIN_EMAILS.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-black text-white">إدارة المنتجات</h2>
          <p className="mt-1 text-sm text-white/70">إضافة وتعديل وتعطيل المنتجات.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10"
          >
            رجوع
          </Link>
          <Link
            href="/admin/products/new"
            className="rounded-2xl bg-white px-4 py-2 text-sm font-black text-black"
          >
            + منتج جديد
          </Link>
        </div>
      </div>

      {error ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/80">خطأ: {error}</div>
      ) : null}

      {!items ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">جاري التحميل…</div>
      ) : items.length === 0 ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">
          ما فيه منتجات. اضغط “منتج جديد”.
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((p) => (
            <div key={p.id} className="ns-surface flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 overflow-hidden rounded-2xl bg-white/5">
                  {p.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                  ) : null}
                </div>
                <div>
                  <div className="font-black text-white">{p.title}</div>
                  <div className="text-xs text-white/60">
                    SAR {Number(p.priceSar).toFixed(2)} • {p.active ? "مفعّل" : "غير مفعّل"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/products/${p.id}/edit`}
                  className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10"
                >
                  تعديل
                </Link>
                <Link
                  href={`/products/${p.id}`}
                  className="rounded-2xl bg-white px-4 py-2 text-sm font-black text-black"
                >
                  عرض
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
