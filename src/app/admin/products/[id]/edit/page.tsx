"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
import { useAuthUser } from "@/lib/auth";
import { ProductForm, ProductFormValue } from "@/components/admin/ProductForm";

type ProductDoc = {
  title: string;
  description?: string;
  priceSar: number;
  active: boolean;
  imageUrl?: string;
};

export default function AdminEditProductPage() {
  const auth = useAuthUser();
  const params = useParams<{ id: string }>();
  const productId = params?.id;

  const [initial, setInitial] = useState<ProductDoc | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.user || !auth.isAdmin) return;
    if (!productId) return;
    const firebaseDb = getFirebaseDb();
    getDoc(doc(firebaseDb, "products", productId))
      .then((snap) => {
        if (!snap.exists()) throw new Error("المنتج غير موجود");
        setInitial(snap.data() as ProductDoc);
        setError(null);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "خطأ غير معروف"));
  }, [auth.user, auth.isAdmin, productId]);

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

  const onSave = async (v: ProductFormValue) => {
    if (!productId) return;
    const firebaseDb = getFirebaseDb();
    setSaving(true);
    setError(null);
    try {
      await updateDoc(doc(firebaseDb, "products", productId), v);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "فشل الحفظ");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-black text-white">تعديل المنتج</h2>
          <p className="mt-1 text-sm text-white/70">ID: <span dir="ltr">{productId}</span></p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/products" className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10">
            رجوع
          </Link>
          {productId ? (
            <Link href={`/products/${productId}`} className="rounded-2xl bg-white px-4 py-2 text-sm font-black text-black">
              عرض في المتجر
            </Link>
          ) : null}
        </div>
      </div>

      {error ? <div className="ns-surface rounded-3xl p-6 text-sm text-white/80">خطأ: {error}</div> : null}

      {!initial ? (
        <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">جاري تحميل البيانات…</div>
      ) : (
        <ProductForm productId={productId!} initial={initial} saving={saving} onSave={onSave} />
      )}
    </div>
  );
}
