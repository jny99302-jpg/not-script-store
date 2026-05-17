import Link from "next/link";

export function Logo({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-10 w-10",
    lg: "h-16 w-16",
  };

  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      <div className={`relative ${iconSizes[size]} flex items-center justify-center rounded-xl overflow-hidden glass transition-transform group-hover:scale-110`}>
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 group-hover:opacity-100 transition-opacity" />
        <span className="relative font-black tracking-tighter text-white z-10">NS</span>
        <div className="absolute -inset-1 bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className={`flex items-center font-black tracking-tight ${sizes[size]}`}>
        <span className="text-white">Not</span>
        <span className="mx-1 text-white/30">|</span>
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent glow-pink">
          Script
        </span>
      </div>
    </Link>
  );
}
