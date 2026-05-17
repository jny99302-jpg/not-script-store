"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getProduct, Product, listProducts } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Zap, MessageSquare, Download, Share2, Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";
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
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <p className="text-white/40 font-bold">جاري تحميل تفاصيل المنتج...</p>
      </div>
    );
  }

  if (error || !p) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="glass p-20 rounded-[3rem] inline-block">
          <h2 className="text-2xl font-bold text-white mb-4">المنتج غير موجود</h2>
          <Link href="/products" className="flex items-center justify-center gap-2 text-primary font-bold hover:underline">
            <ArrowLeft size={18} />
            العودة للمتجر
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-20 pb-20">
      {/* Breadcrumbs / Back */}
      <Link href="/products" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors font-bold group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        العودة لجميع المنتجات
      </Link>

      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        {/* Left: Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="glass overflow-hidden rounded-[2.5rem] relative aspect-video group">
            {p.imageUrl ? (
              <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            ) : (
              <div className="grid h-full w-full place-items-center text-white/10 bg-white/5">
                <Zap size={100} />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 right-6 flex gap-2">
              <button className="p-3 glass rounded-xl hover:bg-white/10 transition-colors"><Share2 size={20} /></button>
              <button className="p-3 glass rounded-xl hover:bg-white/10 transition-colors"><Heart size={20} /></button>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass aspect-video rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-colors opacity-50 hover:opacity-100">
                {p.imageUrl && <img src={p.imageUrl} alt="" className="w-full h-full object-cover" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Details */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase">
              <Zap size={16} className="fill-primary" />
              منتج حصري
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white">{p.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} className="fill-yellow-500 text-yellow-500" />
                ))}
                <span className="text-white/40 text-sm mr-2">(4.9/5 بناءً على 24 تقييم)</span>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-[2rem] space-y-6">
            <div className="flex items-end gap-2">
              <span className="text-4xl font-black text-white">{p.priceSar.toFixed(0)}</span>
              <span className="text-white/40 font-bold mb-1">ر.س</span>
            </div>

            <div className="space-y-4">
              <button
                onClick={() =>
                  cart.add({ productId: p.id, title: p.title, priceSar: p.priceSar, imageUrl: p.imageUrl }, 1)
                }
                className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xl hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(255,0,127,0.3)] hover:shadow-[0_0_40px_rgba(255,0,127,0.5)] flex items-center justify-center gap-3"
              >
                <ShoppingCart size={24} />
                إضافة للسلة
              </button>
              <button className="w-full glass py-5 rounded-2xl font-black text-xl hover:bg-white/5 transition-all">
                شراء سريع
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <ShieldCheck size={20} className="text-secondary" />
                دفع آمن 100%
              </div>
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <Download size={20} className="text-primary" />
                تحميل فوري
              </div>
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <MessageSquare size={20} className="text-accent" />
                دعم فني متواصل
              </div>
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <Clock size={20} className="text-yellow-500" />
                تحديثات مجانية
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">وصف المنتج</h3>
            <div className="glass p-6 rounded-2xl text-white/70 leading-relaxed space-y-4">
              {p.description ? (
                <p>{p.description}</p>
              ) : (
                <p>لا يوجد وصف متوفر لهذا المنتج حالياً.</p>
              )}
              <ul className="list-disc list-inside space-y-2 text-white/50">
                <li>متوافق مع أحدث نسخة من FiveM</li>
                <li>تحسين عالي للأداء (Low Resmon)</li>
                <li>سهل التركيب والإعداد</li>
                <li>يدعم جميع لغات البرمجة (QB/ESX)</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="space-y-10">
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-black text-white">منتجات <span className="neon-text-blue">ذات صلة</span></h2>
            <Link href="/products" className="text-white/40 hover:text-white font-bold transition-colors">عرض الكل</Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} p={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
