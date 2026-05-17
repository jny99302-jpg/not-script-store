"use client";

import Link from "next/link";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ShoppingCart, Eye, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

export function ProductCard({ p }: { p: Product }) {
  const cart = useCart();
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass group relative overflow-hidden rounded-[2rem] transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(255,0,127,0.15)]"
    >
      <Link href={`/products/${p.id}`} className="block relative aspect-[4/3] overflow-hidden">
        {p.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.imageUrl}
            alt={p.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-sm text-white/20 bg-white/5">
            <Zap size={40} className="opacity-20" />
          </div>
        )}
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <Link 
            href={`/products/${p.id}`}
            className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition-all hover:scale-110"
          >
            <Eye size={20} className="text-white" />
          </Link>
          <button 
            onClick={(e) => {
              e.preventDefault();
              cart.add({ productId: p.id, title: p.title, priceSar: p.priceSar, imageUrl: p.imageUrl }, 1);
            }}
            className="p-3 bg-primary/80 hover:bg-primary rounded-full backdrop-blur-md transition-all hover:scale-110 shadow-[0_0_15px_rgba(255,0,127,0.4)]"
          >
            <ShoppingCart size={20} className="text-white" />
          </button>
        </div>

        {/* Tags */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="px-3 py-1 rounded-full glass-dark text-[10px] font-bold text-primary uppercase tracking-wider border-primary/20">
            Exclusive
          </span>
          {p.priceSar > 100 && (
            <span className="px-3 py-1 rounded-full glass-dark text-[10px] font-bold text-secondary uppercase tracking-wider border-secondary/20">
              Premium
            </span>
          )}
        </div>
      </Link>

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors line-clamp-1">{p.title}</h3>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={12} className="fill-yellow-500 text-yellow-500" />
              ))}
              <span className="text-[10px] text-white/30 mr-1">(24 تقييم)</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-black text-white">{p.priceSar.toFixed(0)} <span className="text-xs font-normal text-white/40">ر.س</span></p>
          </div>
        </div>

        {p.description && (
          <p className="text-sm text-white/50 line-clamp-2 leading-relaxed h-10">
            {p.description}
          </p>
        )}

        <div className="grid grid-cols-2 gap-3 pt-2">
          <Link 
            href={`/products/${p.id}`}
            className="flex items-center justify-center gap-2 py-3 rounded-xl glass hover:bg-white/5 transition-colors text-sm font-bold"
          >
            <Eye size={16} />
            عرض
          </Link>
          <button
            onClick={() =>
              cart.add({ productId: p.id, title: p.title, priceSar: p.priceSar, imageUrl: p.imageUrl }, 1)
            }
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(255,0,127,0.2)] hover:shadow-[0_0_30px_rgba(255,0,127,0.4)]"
          >
            <ShoppingCart size={16} />
            شراء
          </button>
        </div>
      </div>
    </motion.div>
  );
}
