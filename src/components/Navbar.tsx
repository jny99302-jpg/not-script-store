"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart";

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
  return (
    <Link
      href={href}
      className={[
        "rounded-xl px-3 py-2 text-sm font-semibold transition",
        active ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10 hover:text-white",
      ].join(" ")}
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const cart = useCart();
  const count = cart.lines.reduce((s, x) => s + x.qty, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070713]/60 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink href="/" label="الرئيسية" />
          <NavLink href="/products" label="المنتجات" />
          <NavLink href="/about" label="حول/تواصل" />
          <NavLink href="/admin" label="لوحة التحكم" />
        </nav>
        <Link
          href="/cart"
          className="ns-surface ns-ring inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-white"
        >
          السلة
          <span className="grid h-6 min-w-6 place-items-center rounded-lg bg-white/10 px-1.5 text-xs">
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}

