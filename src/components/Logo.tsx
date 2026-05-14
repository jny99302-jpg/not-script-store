import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/5 shadow-glow">
        <span className="absolute inset-0 rounded-xl bg-ns-gradient opacity-70" />
        <span className="relative font-black tracking-tight text-white">{siteConfig.brand.short}</span>
      </span>
      <span className="text-lg font-extrabold tracking-tight">
        <span className="text-white">{siteConfig.brand.name.split(" ")[0] ?? siteConfig.brand.name}</span>{" "}
        <span className="bg-gradient-to-l from-ns-pink via-ns-purple to-ns-blue bg-clip-text text-transparent">
          {siteConfig.brand.name.split(" ").slice(1).join(" ") || siteConfig.brand.name}
        </span>
      </span>
    </Link>
  );
}
