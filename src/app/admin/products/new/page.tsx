"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
import { useAuthUser } from "@/lib/auth";
import { ProductForm, ProductFormValue } from "@/components/admin/ProductForm";

export default function AdminNewProductPage() {
  const auth = useAuthUser();
  const [saving, setSaving] = useState(false);
  const [productId, setProductId] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

    setProductId(id);
  }, []);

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
        <p className="mt-2 text-sm text-white/70">أضف إيميلك في الكونفيق.</p>
      </div>
    );
  }

  const onSave = async (v: ProductFormValue) => {
    if (!productId) return;

    const firebaseDb = getFirebaseDb();
    setSaving(true);
    setError(null);

    try {
      await setDoc(doc(firebaseDb, "products", productId), {
        id: productId,
        title: v.title ?? "",
        description: v.description ?? "",
        priceSar: Number(v.priceSar ?? 0),
        imageUrl: v.imageUrl ?? "",
        active: v.active ?? true,
        createdAt: Date.now(),
      });

      setDone(true);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "فشل الحفظ");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-black text-white">منتج جديد</h2>
          <p className="mt-1 text-sm text-white/70">أضف بيانات المنتج وارفع صورة.</p>
        </div>

        <Link href="/admin/products" className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10">
          رجوع
        </Link>
      </div>

      {error ? <div className="ns-surface rounded-3xl p-6 text-sm text-white/80">خطأ: {error}</div> : null}

      {done && productId ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/80">
          تم حفظ المنتج.{" "}
          <Link className="font-black text-white underline" href={`/admin/products/${productId}/edit`}>
            تعديل
          </Link>{" "}
          أو{" "}
          <Link className="font-black text-white underline" href={`/products/${productId}`}>
            عرض في المتجر
          </Link>
          .
        </div>
      ) : null}

      {productId ? <ProductForm productId={productId} saving={saving} onSave={onSave} /> : null}
    </div>
  );
}