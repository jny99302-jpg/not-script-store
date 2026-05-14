import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow md:p-12">
        <div className="absolute inset-0 bg-ns-gradient opacity-60" />
        <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white/80">
              {siteConfig.uiText.heroBadge}
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-5xl">
              {siteConfig.uiText.heroTitlePrefix} <span className="text-ns-pink">{siteConfig.brand.name.split(" ")[0] ?? siteConfig.brand.name}</span>{" "}
              <span className="bg-gradient-to-l from-ns-pink via-ns-purple to-ns-blue bg-clip-text text-transparent">
                {siteConfig.brand.name.split(" ").slice(1).join(" ") || siteConfig.brand.name}
              </span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-white/80">
              {siteConfig.uiText.heroDescription}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-black text-black transition hover:opacity-90"
              >
                تصفّح المنتجات
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-black text-white transition hover:bg-white/10"
              >
                دخول لوحة التحكم
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="ns-surface rounded-3xl p-6">
              <h3 className="text-lg font-black text-white">جاهز للبيع الحقيقي</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">
                Visa + Apple Pay عبر Stripe (يتطلب تفعيل الحساب والتحقق من الدومين).
                التحويل البنكي موجود كخيار يدوي.
              </p>
            </div>
            <div className="ns-surface rounded-3xl p-6">
              <h3 className="text-lg font-black text-white">إضافة منتجات بسهولة</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">
                Firebase (Auth/Firestore/Storage) للمنتجات، الصور، والطلبات.
              </p>
            </div>
            <div className="ns-surface rounded-3xl p-6">
              <h3 className="text-lg font-black text-white">إحساس “جبار”</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">
                مؤشر مخصص + بارالاكس + خلفية متحركة (مع دعم تقليل الحركة).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-4 md:grid-cols-3">
        {[
          { t: "ألوان", d: "وردي / بنفسجي / أزرق + جلاس مورفزم." },
          { t: "الصفحات", d: "الرئيسية، المنتجات، صفحة منتج، السلة/الطلب، تواصل." },
          { t: "لوحة تحكم", d: "تسجيل دخول وإدارة منتجات + صور." },
        ].map((x) => (
          <div key={x.t} className="ns-surface rounded-3xl p-6">
            <h4 className="text-base font-black text-white">{x.t}</h4>
            <p className="mt-2 text-sm leading-7 text-white/70">{x.d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
