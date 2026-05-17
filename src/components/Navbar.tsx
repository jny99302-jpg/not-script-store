"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart";
import { ShoppingCart, LayoutDashboard, Home, ShoppingBag, Info, MessageSquare, Play, Users, LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function NavLink({ href, label, icon: Icon }: { href: string; label: string; icon: LucideIcon }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
  
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 group relative",
        active 
          ? "text-primary bg-primary/10" 
          : "text-white/60 hover:text-white hover:bg-white/5"
      )}
    >
      <Icon size={18} className={cn("transition-transform group-hover:scale-110", active && "animate-pulse-glow")} />
      <span>{label}</span>
      {active && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_var(--primary)]" />
      )}
    </Link>
  );
}

export function Navbar() {
  const cart = useCart();
  const count = cart.lines.reduce((s, x) => s + x.qty, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-4 pt-4">
      <div className="mx-auto max-w-7xl">
        <div className="glass-dark rounded-2xl px-6 py-3 flex items-center justify-between gap-4 border-white/5 shadow-2xl">
          <Logo size="sm" />
          
          <nav className="hidden lg:flex items-center gap-2">
            <NavLink href="/" label="الرئيسية" icon={Home} />
            <NavLink href="/products" label="المتجر" icon={ShoppingBag} />
            <NavLink href="/showcase" label="Showcase" icon={Play} />
            <NavLink href="/discord" label="Discord" icon={Users} />
            <NavLink href="/about" label="من نحن" icon={Info} />
            <NavLink href="/support" label="الدعم" icon={MessageSquare} />
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="hidden sm:flex items-center gap-2 text-white/40 hover:text-white transition-colors px-3 py-2"
            >
              <LayoutDashboard size={20} />
            </Link>
            
            <Link
              href="/cart"
              className="relative group p-2 rounded-xl glass hover:bg-primary/10 transition-all duration-300 border-white/10 hover:border-primary/30"
            >
              <ShoppingCart size={22} className="text-white group-hover:text-primary transition-colors" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-[0_0_10px_rgba(255,0,127,0.5)]">
                  {count}
                </span>
              )}
            </Link>

            <button className="lg:hidden p-2 text-white/60">
              <div className="w-6 h-0.5 bg-current mb-1.5" />
              <div className="w-6 h-0.5 bg-current mb-1.5" />
              <div className="w-6 h-0.5 bg-current" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
