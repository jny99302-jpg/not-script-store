"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { ShoppingBag, MessageSquare, Play, Users, ArrowRight, Zap, Shield, Rocket, Star } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { useEffect, useState } from "react";
import { listProducts, Product } from "@/lib/products";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    listProducts().then(setProducts);
  }, []);

  const stats = [
    { label: "عميل سعيد", value: "500+", icon: Users },
    { label: "مبيعات ناجحة", value: "1.2k", icon: ShoppingBag },
    { label: "سكربت حصري", value: "45+", icon: Zap },
    { label: "عضو ديسكورد", value: "2.5k", icon: MessageSquare },
  ];

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 space-y-8"
        >
          <Logo size="lg" className="justify-center mb-8" />
          
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-black tracking-tighter text-white"
            >
              Premium <span className="neon-text-pink">FiveM</span> Resources
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-white/50 font-medium max-w-2xl mx-auto"
            >
              Built For Serious Servers. Exclusive Development.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 pt-8"
          >
            <Link 
              href="/products" 
              className="group flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(255,0,127,0.3)] hover:shadow-[0_0_40px_rgba(255,0,127,0.5)]"
            >
              <ShoppingBag size={20} />
              Browse Store
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/discord" 
              className="flex items-center gap-2 glass px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/5 transition-all"
            >
              <Users size={20} />
              Discord
            </Link>
            <Link 
              href="/showcase" 
              className="flex items-center gap-2 glass px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/5 transition-all"
            >
              <Play size={20} />
              Showcase
            </Link>
          </motion.div>
        </motion.div>

        {/* Hero Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full -z-10 animate-pulse" />
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[2.5rem] text-center space-y-2 group hover:border-primary/20 transition-colors"
            >
              <div className="inline-flex p-3 rounded-2xl bg-white/5 text-primary group-hover:scale-110 transition-transform">
                <stat.icon size={24} />
              </div>
              <h3 className="text-3xl font-black text-white">{stat.value}</h3>
              <p className="text-white/40 text-sm font-bold uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-[10px] font-bold text-primary uppercase tracking-widest border-primary/20">
              <Star size={12} className="fill-primary" />
              أفضل الاختيارات
            </div>
            <h2 className="text-4xl font-black text-white">منتجات <span className="neon-text-blue">مميزة</span></h2>
          </div>
          <Link href="/products" className="group flex items-center gap-2 text-white/50 hover:text-white transition-colors font-bold">
            عرض الكل
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 3).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Features / Why Us */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="glass rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                لماذا تختار <span className="neon-text-pink">Not | Script</span>؟
              </h2>
              <p className="text-xl text-white/50 leading-relaxed">
                نحن لا نبيع سكربتات فقط، نحن نبيع تجربة تطوير فريدة تضمن استقرار وقوة خادمك.
              </p>
              <div className="space-y-6">
                {[
                  { title: "تطوير حصري", desc: "جميع السكربتات مطورة من الصفر وبأعلى المعايير.", icon: Zap },
                  { title: "حماية متقدمة", desc: "نظام حماية وتشفير يضمن خصوصية ملفاتك.", icon: Shield },
                  { title: "دعم فني سريع", desc: "فريقنا متواجد دائماً لمساعدتك في أي مشكلة.", icon: MessageSquare },
                  { title: "تحديثات مستمرة", desc: "نحن نطور منتجاتنا باستمرار لمواكبة تحديثات اللعبة.", icon: Rocket },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl glass flex items-center justify-center text-primary">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg">{item.title}</h4>
                      <p className="text-white/40">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square glass rounded-[2.5rem] flex items-center justify-center overflow-hidden group">
                <Logo size="lg" className="scale-150 group-hover:scale-[1.7] transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-50" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 glass rounded-full flex items-center justify-center animate-float">
                <Zap size={32} className="text-secondary" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 glass rounded-full flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
                <Star size={40} className="text-primary fill-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="relative glass rounded-[3rem] p-12 md:p-20 text-center space-y-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
          <h2 className="text-4xl md:text-6xl font-black text-white relative z-10">
            جاهز لرفع مستوى خادمك؟
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto relative z-10">
            انضم إلى أكثر من 500 صاحب خادم يثقون في منتجاتنا.
          </p>
          <div className="flex justify-center gap-4 relative z-10">
            <Link 
              href="/products" 
              className="bg-white text-black px-10 py-4 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-xl"
            >
              ابدأ الآن
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
