import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-white/70 md:flex-row">
        <p>
          © {new Date().getFullYear()} {siteConfig.brand.name} — متجر وردي/بنفسجي/أزرق.
        </p>
        <p className="text-white/50">Visa + Apple Pay (عبر Stripe) + تحويل بنكي يدوي.</p>
      </div>
    </footer>
  );
}
