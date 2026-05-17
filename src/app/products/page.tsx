"use client";

import { useEffect, useState } from "react";
import { listProducts, Product } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Search, ShoppingBag, Loader2, Sparkles, Filter, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductsPage() {
  const [items, setItems] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    listProducts()
      .then((p) => {
        const active = p.filter((x) => x.active !== false);
        setItems(active);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "خطأ غير معروف"));
  }, []);

  const filteredItems = items ? items.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (activeCategory === "All" || true)
  ) : null;

  const categories = ["All", "Scripts", "UI/UX", "Maps", "Cars"];

  return (
    <div className="max-w-[1400px] mx-auto px-8 space-y-20 pb-40">
      {/* Header Section */}
      <div className="relative pt-20 text-center space-y-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-primary/5 blur-[120px] rounded-full -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-luxury text-[10px] font-black text-secondary uppercase tracking-[0.3em] border-secondary/20"
        >
          <Sparkles size={14} className="animate-pulse-glow" />
          The Not | Script Marketplace
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-black text-white leading-tight"
        >
          تصفح <span className="text-neon-purple italic">المستقبل</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-white/40 text-xl max-w-2xl mx-auto font-medium"
        >
          اكتشف مجموعتنا الحصرية من السكربتات والأدوات المصممة خصيصاً لتجعل خادمك يتصدر القائمة.
        </motion.p>
      </div>

      {/* Search & Filter Bar */}
      <div className="sticky top-32 z-50 py-6">
        <div className="glass-luxury rounded-[2.5rem] p-4 flex flex-col lg:flex-row gap-6 items-center justify-between border-white/5 shadow-2xl backdrop-blur-3xl">
          <div className="relative w-full lg:max-w-xl group">
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors duration-300" size={24} />
            <input 
              type="text" 
              placeholder="ابحث عن سكربت، نظام، أو أداة..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 pr-16 pl-6 text-white font-bold placeholder:text-white/10 focus:outline-none focus:border-primary/30 focus:ring-4 focus:ring-primary/5 transition-all duration-500"
            />
            {search && (
              <button 
                onClick={() => setSearch("")}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            <div className="flex items-center gap-2 px-4 border-l border-white/5 ml-2">
              <Filter size={18} className="text-white/20" />
              <span className="text-[10px] font-black uppercase text-white/20 tracking-widest">Filters</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-500 whitespace-nowrap ${
                  activeCategory === cat 
                  ? "bg-primary text-white shadow-[0_0_20px_rgba(124,77,255,0.4)]" 
                  : "glass-card text-white/40 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="min-h-[600px]">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="glass-luxury rounded-[3rem] p-20 text-center border-accent/20"
            >
              <h3 className="text-2xl font-black text-accent mb-4">خطأ في الاتصال</h3>
              <p className="text-white/40">{error}</p>
            </motion.div>
          ) : !items ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-40 space-y-8"
            >
              <div className="relative">
                <Loader2 size={60} className="animate-spin text-primary" />
                <div className="absolute inset-0 bg-primary/20 blur-xl animate-pulse" />
              </div>
              <p className="text-white/40 font-black uppercase tracking-[0.4em] text-xs">Accessing Database...</p>
            </motion.div>
          ) : filteredItems?.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-luxury rounded-[4rem] p-32 text-center space-y-8 border-white/5"
            >
              <div className="inline-flex w-24 h-24 rounded-3xl bg-white/5 items-center justify-center text-white/10">
                <ShoppingBag size={48} />
              </div>
              <div className="space-y-3">
                <h3 className="text-3xl font-black text-white">لم يتم العثور على نتائج</h3>
                <p className="text-white/30 text-lg">لم نجد أي منتجات تطابق بحثك حالياً.</p>
              </div>
              <button 
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="px-10 py-5 bg-white/5 rounded-2xl text-white font-black text-sm hover:bg-white/10 transition-all"
              >
                إعادة تعيين البحث
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence>
                {filteredItems?.map((p) => (
                  <ProductCard key={p.id} p={p} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
