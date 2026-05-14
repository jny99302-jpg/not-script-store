"use client";

import Link from "next/link";
import { useAuthUser } from "@/lib/auth";
import { siteConfig } from "@/config/site";

export default function AdminHomePage() {
  const auth = useAuthUser();

  if (auth.loading) {
    return <div className="ns-surface rounded-3xl p-6 text-sm text-white/70">جاري التحقق…</div>;
  }

  if (!auth.user) {
    return (
      <div className="ns-surface rounded-3xl p-8">
        <h2 className="text-2xl font-black text-white">لوحة التحكم</h2>
        <p className="mt-2 text-sm text-white/70">سجل دخول لإدارة المنتجات.</p>
        <Link
          href="/admin/login"
          className="mt-5 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-black text-black"
        >
          تسجيل الدخول
        </Link>
      </div>
    );
  }

  if (!auth.isAdmin) {
    return (
      <div className="ns-surface rounded-3xl p-8">
        <h2 className="text-2xl font-black text-white">صلاحيات غير كافية</h2>
        <p className="mt-2 text-sm text-white/70">
          حسابك مسجل دخول لكن مو ضمن قائمة الإداريين. عدل قائمة الإيميلات في{" "}
          <code className="rounded bg-white/10 px-2 py-1 text-xs">src/config/site.ts</code>.
        </p>
        <button
          onClick={() => auth.signOut()}
          className="mt-5 inline-flex rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-black text-white hover:bg-white/10"
        >
          تسجيل الخروج
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="ns-surface rounded-3xl p-8">
        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-black text-white">لوحة التحكم</h2>
            <p className="mt-2 text-sm text-white/70">مرحبًا {auth.user.email}</p>
          </div>
          <button
            onClick={() => auth.signOut()}
            className="inline-flex rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-black text-white hover:bg-white/10"
          >
            تسجيل الخروج
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link href="/admin/products" className="ns-surface rounded-3xl p-6 hover:bg-white/10 transition">
          <h3 className="text-lg font-black text-white">إدارة المنتجات</h3>
          <p className="mt-2 text-sm text-white/70">إضافة / تعديل / تعطيل منتجات.</p>
        </Link>
        <Link href="/admin/orders" className="ns-surface rounded-3xl p-6 hover:bg-white/10 transition">
          <h3 className="text-lg font-black text-white">الطلبات</h3>
          <p className="mt-2 text-sm text-white/70">متابعة الطلبات والمدفوعات والتحويلات.</p>
        </Link>
        <Link href="/admin/analytics" className="ns-surface rounded-3xl p-6 hover:bg-white/10 transition">
          <h3 className="text-lg font-black text-white">تقارير سريعة</h3>
          <p className="mt-2 text-sm text-white/70">إحصائيات مبيعات بسيطة (MVP).</p>
        </Link>
        <Link href="/admin/settings" className="ns-surface rounded-3xl p-6 hover:bg-white/10 transition">
          <h3 className="text-lg font-black text-white">إعدادات</h3>
          <p className="mt-2 text-sm text-white/70">كل التعديل من الكونيفق: {siteConfig.brand.name}.</p>
        </Link>
        <Link href="/products" className="ns-surface rounded-3xl p-6 hover:bg-white/10 transition">
          <h3 className="text-lg font-black text-white">عرض المتجر</h3>
          <p className="mt-2 text-sm text-white/70">شوف المتجر مثل العميل.</p>
        </Link>
      </div>
    </div>
  );
}
