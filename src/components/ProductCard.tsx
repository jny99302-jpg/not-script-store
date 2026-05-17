"use client";

import Link from "next/link";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ShoppingCart, Eye, Star, Zap, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function ProductCard({ p }: { p: Product }) {
  const cart = useCart();
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, cubicBezier: [0.23, 1, 0.32, 1] }}
      className="group relative preserve-3d"
    >
      <div className="glass-card relative overflow-hidden rounded-[2.5rem] flex flex-col h-full">
        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-br from-primary via-secondary to-accent opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-700" />
        
        {/* Image Section */}
        <Link href={`/products/${p.id}`} className="block relative aspect-[4/3] overflow-hidden rounded-t-[2.5rem]">
          <div className="absolute inset-0 bg-[#020205]/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
          {p.imageUrl ? (
            <img
              src={p.imageUrl}
              alt={p.title}
              className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-white/5">
              <Zap size={60} className="text-white/10 group-hover:text-primary transition-colors duration-500 group-hover:animate-pulse-glow" />
            </div>
          )}
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4 bg-black/40 backdrop-blur-sm">
            <Link 
              href={`/products/${p.id}`}
              className="w-14 h-14 glass-luxury rounded-2xl flex items-center justify-center text-white hover:bg-primary transition-all duration-300 hover:scale-110"
            >
              <Eye size={24} />
            </Link>
            <button 
              onClick={(e) => {
                e.preventDefault();
                cart.add({ productId: p.id, title: p.title, priceSar: p.priceSar, imageUrl: p.imageUrl }, 1);
              }}
              className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white hover:bg-accent transition-all duration-300 hover:scale-110 shadow-[0_0_30px_rgba(124,77,255,0.4)]"
            >
              <ShoppingCart size={24} />
            </button>
          </div>

          {/* Badges */}
          <div className="absolute top-6 left-6 z-30 flex flex-col gap-2">
            <span className="px-4 py-1.5 rounded-full glass-luxury text-[10px] font-black text-primary uppercase tracking-[0.2em] border-primary/20">
              Exclusive
            </span>
            {p.priceSar > 100 && (
              <span className="px-4 py-1.5 rounded-full glass-luxury text-[10px] font-black text-secondary uppercase tracking-[0.2em] border-secondary/20">
                Premium
              </span>
            )}
          </div>
        </Link>

        {/* Content Section */}
        <div className="p-8 flex flex-col flex-grow space-y-6 relative z-10">
          <div className="space-y-3">
            <div className="flex justify-between items-start gap-4">
              <Link href={`/products/${p.id}`} className="block group/title">
                <h3 className="text-2xl font-black text-white group-hover:text-primary transition-colors duration-300 line-clamp-1 flex items-center gap-2">
                  {p.title}
                  <ArrowUpRight size={18} className="opacity-0 -translate-y-1 translate-x-1 group-hover/title:opacity-100 group-hover/title:translate-y-0 group-hover/title:translate-x-0 transition-all" />
                </h3>
              </Link>
              <div className="text-right">
                <p className="text-3xl font-black text-white tracking-tighter">
                  {p.priceSar.toFixed(0)}
                  <span className="text-sm font-bold text-white/30 mr-1 uppercase">ر.س</span>
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className="fill-primary text-primary opacity-80" />
                ))}
              </div>
              <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">(24 REVIEWS)</span>
            </div>
          </div>

          <p className="text-sm text-white/40 line-clamp-2 leading-relaxed font-medium">
            {p.description || "لا يوجد وصف متوفر لهذا المنتج حالياً. سكربت حصري ومميز لخادمك."}
          </p>

          <div className="pt-4 mt-auto border-t border-white/5 flex gap-4">
            <Link 
              href={`/products/${p.id}`}
              className="flex-1 h-14 glass-luxury rounded-2xl flex items-center justify-center gap-2 font-black text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all"
            >
              التفاصيل
            </Link>
            <button
              onClick={() =>
                cart.add({ productId: p.id, title: p.title, priceSar: p.priceSar, imageUrl: p.imageUrl }, 1)
              }
              className="flex-1 h-14 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center gap-2 font-black text-sm text-white hover:scale-[1.02] transition-all shadow-[0_10px_20px_rgba(124,77,255,0.2)]"
            >
              شراء
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
