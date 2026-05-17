"use client";

import { motion } from "framer-motion";
import { Play, ExternalLink, Star } from "lucide-react";

export default function ShowcasePage() {
  const items = [
    { title: "خادم ملوك العرب", desc: "سكربت نظام عصابات متكامل مع واجهة مستخدم احترافية.", video: "#" },
    { title: "خادم FiveLife", desc: "نظام وظائف متطور يعتمد على الذكاء الاصطناعي.", video: "#" },
    { title: "خادم Legend RP", desc: "تحسين شامل لأداء الخادم وتقليل استهلاك الموارد.", video: "#" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-20">
      <section className="text-center space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-[10px] font-bold text-accent uppercase tracking-widest border-accent/20"
        >
          <Star size={12} className="fill-accent" />
          أعمالنا
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white"
        >
          معرض <span className="neon-text-blue">الإنجازات</span>
        </motion.h1>
        <p className="text-xl text-white/50 max-w-2xl mx-auto">
          شاهد كيف ساهمت منتجاتنا في تحويل خوادم عادية إلى مشاريع عالمية ناجحة.
        </p>
      </section>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass group overflow-hidden rounded-[2.5rem] hover:border-accent/30 transition-all"
          >
            <div className="aspect-video bg-white/5 relative flex items-center justify-center overflow-hidden">
              <Play size={48} className="text-white/20 group-hover:text-accent group-hover:scale-125 transition-all" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="p-8 space-y-4">
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              <button className="flex items-center gap-2 text-accent font-bold text-sm hover:underline">
                شاهد العرض
                <ExternalLink size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="glass rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="space-y-4 text-center md:text-right">
          <h2 className="text-3xl font-black text-white">هل تريد أن يكون خادمك التالي؟</h2>
          <p className="text-white/50">تواصل معنا الآن لنبدأ رحلة التميز معاً.</p>
        </div>
        <a href="/discord" className="bg-accent text-white px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-[0_0_30px_rgba(124,77,255,0.3)]">
          انضم للديسكورد
        </a>
      </section>
    </div>
  );
}
