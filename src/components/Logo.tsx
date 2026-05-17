import Link from "next/link";
import { motion } from "framer-motion";

export function Logo({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-20 w-20",
  };

  return (
    <Link href="/" className={`flex items-center gap-4 group ${className}`}>
      <div className={`relative ${iconSizes[size]} flex items-center justify-center rounded-2xl overflow-hidden glass-luxury transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(124,77,255,0.4)] group-hover:rotate-[10deg]`}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent opacity-20 group-hover:opacity-40 transition-opacity" />
        <span className="relative font-black tracking-tighter text-white z-10 drop-shadow-2xl">NS</span>
        <div className="absolute inset-0 bg-white/10 group-hover:translate-x-full transition-transform duration-1000 skew-x-12" />
      </div>
      <div className={`flex items-center font-black tracking-tighter ${sizes[size]}`}>
        <span className="text-white group-hover:text-primary transition-colors duration-300">Not</span>
        <span className="mx-2 text-white/10 group-hover:text-white/30 transition-colors">|</span>
        <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-pulse-glow">
          Script
        </span>
      </div>
    </Link>
  );
}
