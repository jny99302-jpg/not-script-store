import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <div className="ns-surface rounded-3xl p-8">
        <h2 className="text-2xl font-black text-white">حول {siteConfig.brand.name}</h2>
        <p className="mt-3 text-sm leading-8 text-white/80">
          هذا قالب متجر جاهز لإضافة منتجاتك، مع ألوان وردي/بنفسجي/أزرق وتحريك ماوس قوي.
          تقدر تخصصه بالكامل: نصوص، صور، طرق تواصل، وسياسات المتجر.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="ns-surface rounded-3xl p-6">
          <h3 className="text-lg font-black text-white">التواصل</h3>
          <p className="mt-2 text-sm text-white/70">
            واتساب: {siteConfig.contact.whatsapp} <br />
            إيميل: {siteConfig.contact.email}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <a className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 font-black text-white hover:bg-white/10" href={siteConfig.contact.instagramUrl} target="_blank" rel="noreferrer">
              إنستغرام
            </a>
            <a className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2 font-black text-white hover:bg-white/10" href={siteConfig.contact.tiktokOrSnapUrl} target="_blank" rel="noreferrer">
              سناب/تيك توك
            </a>
            <a className="rounded-2xl bg-white px-4 py-2 font-black text-black" href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/^0/, "966")}`} target="_blank" rel="noreferrer">
              واتساب
            </a>
          </div>
        </div>
        <div className="ns-surface rounded-3xl p-6">
          <h3 className="text-lg font-black text-white">لوحة التحكم</h3>
          <p className="mt-2 text-sm text-white/70">
            لإضافة منتجاتك ادخل لوحة التحكم وسجل دخول بالبريد/كلمة المرور.
          </p>
          <Link href="/admin" className="mt-4 inline-flex rounded-2xl bg-white px-4 py-2 text-sm font-black text-black">
            فتح لوحة التحكم
          </Link>
        </div>
      </div>
    </div>
  );
}
