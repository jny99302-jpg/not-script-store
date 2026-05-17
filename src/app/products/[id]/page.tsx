"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getProduct, Product, listProducts } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Zap, MessageSquare, Download, Share2, Heart, Clock, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const productId = params?.id;
  const [p, setP] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cart = useCart();

  useEffect(() => {
    if (!productId) return;
    Promise.all([
      getProduct(productId),
      listProducts()
    ])
      .then(([product, allProducts]) => {
        setP(product);
        setRelated(allProducts.filter(item => item.id !== productId).slice(0, 3));
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "خطأ غير معروف"))
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen space-y-8">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
          <div className="absolute inset-0 bg-primary/20 blur-2xl animate-pulse" />
        </div>
        <p className="text-white/40 font-black uppercase tracking-[0.4em] text-xs">Loading Resource Data...</p>
      </div>
    );
  }

  if (error || !p) {
    return (
      <div className="max-w-[1400px] mx-auto px-8 py-40 text-center space-y-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-luxury p-24 rounded-[4rem] inline-block border-white/5"
        >
          <div className="w-20 h-20 rounded-3xl bg-accent/10 flex items-center justify-center text-accent mx-auto mb-8">
            <Zap size={40} />
          </div>
          <h2 className="text-4xl font-black text-white mb-6">المنتج غير موجود</h2>
          <p className="text-white/40 mb-10 max-w-md mx-auto font-medium">عذراً، يبدو أن هذا السكربت غير متاح حالياً أو تم نقله لمكان آخر.</p>
          <Link href="/products" className="group inline-flex items-center justify-center gap-3 bg-white text-black px-10 py-5 rounded-[2rem] font-black text-lg transition-all hover:scale-105">
            <ArrowLeft size={24} className="group-hover:-translate-x-2 transition-transform" />
            العودة للمتجر
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-8 space-y-32 pb-40">
      {/* Breadcrumbs & Navigation */}
      <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-white/20 pt-10">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link href="/products" className="hover:text-primary transition-colors">Marketplace</Link>
        <ChevronRight size={12} />
        <span className="text-white/60">{p.title}</span>
      </div>

      <div className="grid gap-20 lg:grid-cols-2 items-start">
        {/* Left: Visuals */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, cubicBezier: [0.23, 1, 0.32, 1] }}
          className="space-y-8"
        >
          <div className="relative glass-luxury overflow-hidden rounded-[3.5rem] border-white/5 group aspect-video shadow-2xl">
            {p.imageUrl ? (
              <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            ) : (
              <div className="grid h-full w-full place-items-center bg-white/5">
                <Zap size={120} className="text-white/5 group-hover:text-primary transition-colors duration-500 group-hover:animate-pulse-glow" />
              </div>
            )}
            
            {/* Visual Effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="absolute bottom-8 right-8 flex gap-4">
              <button className="w-14 h-14 glass-luxury rounded-2xl flex items-center justify-center text-white/60 hover:text-white hover:border-primary/50 transition-all">
                <Share2 size={24} />
              </button>
              <button className="w-14 h-14 glass-luxury rounded-2xl flex items-center justify-center text-white/60 hover:text-accent hover:border-accent/50 transition-all">
                <Heart size={24} />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-luxury aspect-video rounded-2xl overflow-hidden cursor-pointer border-white/5 hover:border-primary/50 transition-all opacity-40 hover:opacity-100 hover:scale-105">
                {p.imageUrl && <img src={p.imageUrl} alt="" className="w-full h-full object-cover" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Info & Actions */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, cubicBezier: [0.23, 1, 0.32, 1] }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="px-5 py-2 rounded-full glass-luxury border-primary/20 text-[10px] font-black text-primary uppercase tracking-[0.3em]">
                Elite Resource
              </span>
              <div className="flex items-center gap-1 ml-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} className="fill-primary text-primary opacity-80" />
                ))}
                <span className="text-white/20 text-xs font-black uppercase tracking-widest mr-2">4.9/5 Rating</span>
              </div>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black text-white tracking-tighter leading-tight">{p.title}</h1>
            
            <div className="flex items-center gap-6 pt-4 border-t border-white/5">
              <div className="flex items-center gap-3 text-white/40 font-medium">
                <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-secondary">
                  <ShieldCheck size={20} />
                </div>
                دفع آمن
              </div>
              <div className="flex items-center gap-3 text-white/40 font-medium">
                <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-primary">
                  <Download size={20} />
                </div>
                تحميل فوري
              </div>
            </div>
          </div>

          <div className="glass-luxury p-10 rounded-[3rem] border-white/5 space-y-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full group-hover:bg-primary/10 transition-colors" />
            
            <div className="relative z-10 space-y-2">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Investment Value</p>
              <div className="flex items-end gap-3">
                <span className="text-6xl font-black text-white tracking-tighter">{p.priceSar.toFixed(0)}</span>
                <span className="text-2xl font-black text-white/20 mb-2">ر.س</span>
              </div>
            </div>

            <div className="relative z-10 grid gap-4">
              <button
                onClick={() =>
                  cart.add({ productId: p.id, title: p.title, priceSar: p.priceSar, imageUrl: p.imageUrl }, 1)
                }
                className="w-full h-20 bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_auto] animate-gradient-x rounded-[2rem] flex items-center justify-center gap-4 text-white font-black text-2xl hover:scale-[1.02] transition-all shadow-[0_15px_40px_rgba(124,77,255,0.4)]"
              >
                <ShoppingCart size={28} />
                امتلاك السكربت الآن
              </button>
              <button className="w-full h-20 glass-luxury rounded-[2rem] border-white/10 text-white font-black text-2xl hover:bg-white/5 transition-all">
                تجربة حية (Live Showcase)
              </button>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
              <div className="flex items-center gap-3 text-white/40 text-sm font-bold">
                <MessageSquare size={20} className="text-accent" />
                دعم فني متميز
              </div>
              <div className="flex items-center gap-3 text-white/40 text-sm font-bold">
                <Clock size={20} className="text-yellow-500" />
                تحديثات مدى الحياة
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-black text-white uppercase tracking-widest flex items-center gap-4">
              المواصفات التقنية
              <div className="h-[1px] flex-1 bg-white/5" />
            </h3>
            <div className="glass-luxury p-10 rounded-[3rem] border-white/5 text-white/50 leading-relaxed space-y-8 text-lg font-medium">
              {p.description ? (
                <p>{p.description}</p>
              ) : (
                <p>هذا السكربت يمثل قمة الابتكار في تطوير FiveM، حيث تم بناؤه باستخدام أحدث التقنيات لضمان أفضل أداء واستقرار لخادمك.</p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "تحسين شامل للأداء (Low Resmon)",
                  "دعم QB-Core & ESX Legacy",
                  "واجهة مستخدم عصرية وقابلة للتخصيص",
                  "نظام ترجمة مدمج (Multilingual)",
                  "تحديثات أمنية دورية",
                  "سهولة كاملة في التركيب والإعداد"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    <span className="group-hover:text-white transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      <AnimatePresence>
        {related.length > 0 && (
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-16"
          >
            <div className="flex flex-col md:flex-row items-end justify-between gap-8">
              <div className="space-y-4">
                <div className="text-secondary font-black uppercase tracking-[0.4em] text-xs">More from Not | Script</div>
                <h2 className="text-5xl font-black text-white">منتجات قد <span className="text-neon-blue italic">تعجبك</span></h2>
              </div>
              <Link href="/products" className="text-white/20 hover:text-white font-black transition-colors flex items-center gap-3">
                عرض كل السكربتات
                <ArrowLeft size={20} className="rotate-180" />
              </Link>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} p={item} />
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
