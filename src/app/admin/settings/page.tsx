"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useAuthUser } from "@/lib/auth";

export default function AdminSettingsPage() {
  const auth = useAuthUser();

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
          <h2 className="text-2xl font-black text-white">إعدادات (من الكونيفق)</h2>
          <p className="mt-1 text-sm text-white/70">
            كل التعديل يكون من: <code className="rounded bg-white/10 px-2 py-1 text-xs">src/config/site.ts</code>
          </p>
        </div>
        <Link href="/admin" className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-white hover:bg-white/10">
          رجوع
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="ns-surface rounded-3xl p-6">
          <h3 className="text-lg font-black text-white">الهوية</h3>
          <div className="mt-3 text-sm text-white/80">
            الاسم: <span className="font-black text-white">{siteConfig.brand.name}</span>
            <br />
            الشعار المختصر: <span className="font-black text-white">{siteConfig.brand.short}</span>
            <br />
            الشعار/الوصف: <span className="text-white/70">{siteConfig.brand.tagline}</span>
          </div>
        </div>

        <div className="ns-surface rounded-3xl p-6">
          <h3 className="text-lg font-black text-white">الأدمن</h3>
          <div className="mt-3 text-sm text-white/80">
            الإيميلات المسموحة:
            <ul className="mt-2 list-disc pr-6 text-white/70">
              {siteConfig.admin.emails.map((e) => (
                <li key={e} dir="ltr">
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ns-surface rounded-3xl p-6">
          <h3 className="text-lg font-black text-white">التواصل</h3>
          <div className="mt-3 text-sm text-white/80">
            واتساب: <span dir="ltr">{siteConfig.contact.whatsapp}</span>
            <br />
            إيميل: <span dir="ltr">{siteConfig.contact.email}</span>
            <br />
            إنستغرام: <span dir="ltr">{siteConfig.contact.instagramUrl}</span>
            <br />
            سناب/تيك توك: <span dir="ltr">{siteConfig.contact.tiktokOrSnapUrl}</span>
          </div>
        </div>

        <div className="ns-surface rounded-3xl p-6">
          <h3 className="text-lg font-black text-white">التحويل البنكي</h3>
          <div className="mt-3 text-sm text-white/80">
            المستفيد: {siteConfig.bankTransfer.beneficiaryName}
            <br />
            IBAN: <span dir="ltr">{siteConfig.bankTransfer.iban}</span>
            <br />
            ملاحظة: <span className="text-white/70">{siteConfig.bankTransfer.note}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

