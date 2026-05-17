"use client";

import { useEffect, useState } from "react";
import { listProducts, Product } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Search, ShoppingBag, Loader2, Sparkles } from "lucide-react";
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
    <div className="max-w-7xl mx-auto px-4 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-[10px] font-bold text-secondary uppercase tracking-widest border-secondary/20"
        >
          <Sparkles size={12} />
          متجر Not | Script
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white"
        >
          تصفح <span className="neon-text-pink">المنتجات</span> الحصرية
        </motion.h1>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="relative w-full md:max-w-md group">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="ابحث عن سكربت..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                activeCategory === cat 
                ? "bg-primary text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]" 
                : "glass text-white/50 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {error ? (
          <div className="glass rounded-3xl p-12 text-center text-red-400">
            تعذر تحميل المنتجات: {error}
          </div>
        ) : null}

        {!items ? (
          <div className="flex flex-col items-center justify-center p-20 space-y-4">
            <Loader2 size={40} className="animate-spin text-primary" />
            <p className="text-white/40 font-bold">جاري تحميل المتجر...</p>
          </div>
        ) : filteredItems?.length === 0 ? (
          <div className="glass rounded-[3rem] p-20 text-center space-y-6">
            <div className="inline-flex p-6 rounded-full bg-white/5 text-white/20">
              <ShoppingBag size={48} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">لم يتم العثور على نتائج</h3>
              <p className="text-white/40">حاول البحث بكلمات أخرى أو تصفح الأقسام.</p>
            </div>
            <button 
              onClick={() => { setSearch(""); setActiveCategory("All"); }}
              className="text-primary font-bold hover:underline"
            >
              إعادة تعيين البحث
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence>
              {filteredItems?.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
