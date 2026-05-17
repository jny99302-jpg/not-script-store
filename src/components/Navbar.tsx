"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart";
import { ShoppingCart, LayoutDashboard, Home, ShoppingBag, Info, MessageSquare, Play, Users, LucideIcon, Menu } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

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
        "flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-500 group relative overflow-hidden",
        active 
          ? "text-white" 
          : "text-white/40 hover:text-white"
      )}
    >
      {active && (
        <motion.div 
          layoutId="nav-bg"
          className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
      )}
      <Icon size={18} className={cn("transition-all duration-500 group-hover:scale-125 group-hover:rotate-12", active ? "text-primary animate-pulse-glow" : "text-white/40 group-hover:text-primary")} />
      <span className="relative z-10">{label}</span>
      {active && (
        <motion.span 
          layoutId="nav-underline"
          className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-transparent"
        />
      )}
    </Link>
  );
}

export function Navbar() {
  const cart = useCart();
  const count = cart.lines.reduce((s, x) => s + x.qty, 0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-[100] transition-all duration-700 px-4 md:px-8",
      scrolled ? "pt-4" : "pt-8"
    )}>
      <div className="mx-auto max-w-[1400px]">
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={cn(
            "glass-luxury rounded-[2.5rem] px-8 py-4 flex items-center justify-between gap-8 border-white/5 transition-all duration-700",
            scrolled ? "shadow-[0_20px_50px_rgba(0,0,0,0.5)] py-3" : "py-5"
          )}
        >
          <Logo size="sm" />
          
          <nav className="hidden xl:flex items-center gap-2">
            <NavLink href="/" label="الرئيسية" icon={Home} />
            <NavLink href="/products" label="المتجر" icon={ShoppingBag} />
            <NavLink href="/showcase" label="Showcase" icon={Play} />
            <NavLink href="/discord" label="Discord" icon={Users} />
            <NavLink href="/about" label="من نحن" icon={Info} />
            <NavLink href="/support" label="الدعم" icon={MessageSquare} />
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="hidden sm:flex items-center justify-center w-12 h-12 rounded-2xl glass-card text-white/40 hover:text-primary hover:border-primary/50 transition-all duration-500"
            >
              <LayoutDashboard size={22} />
            </Link>
            
            <Link
              href="/cart"
              className="relative group flex items-center justify-center w-12 h-12 rounded-2xl glass-card hover:border-primary/50 transition-all duration-500"
            >
              <ShoppingCart size={22} className="text-white group-hover:text-primary transition-all duration-500 group-hover:scale-110" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-[10px] font-black text-white shadow-[0_0_15px_rgba(124,77,255,0.6)]"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden flex items-center justify-center w-12 h-12 rounded-2xl glass-card text-white/60 hover:text-white transition-all"
            >
              <Menu size={24} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 mt-4 glass-luxury rounded-[2.5rem] p-8 xl:hidden border-white/10 shadow-2xl"
          >
            <nav className="flex flex-col gap-4">
              <NavLink href="/" label="الرئيسية" icon={Home} />
              <NavLink href="/products" label="المتجر" icon={ShoppingBag} />
              <NavLink href="/showcase" label="Showcase" icon={Play} />
              <NavLink href="/discord" label="Discord" icon={Users} />
              <NavLink href="/about" label="من نحن" icon={Info} />
              <NavLink href="/support" label="الدعم" icon={MessageSquare} />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
