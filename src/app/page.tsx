"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Logo } from "@/components/Logo";
import { ShoppingBag, MessageSquare, Play, Users, ArrowRight, Zap, Shield, Rocket, Star, Quote, ChevronRight, ChevronLeft } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { useEffect, useState, useRef } from "react";
import { listProducts, Product } from "@/lib/products";

const ScrollReveal = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, cubicBezier: [0.23, 1, 0.32, 1] }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    listProducts().then(setProducts);
  }, []);

  const stats = [
    { label: "عميل سعيد", value: "500+", icon: Users, color: "text-primary" },
    { label: "مبيعات ناجحة", value: "1.2k", icon: ShoppingBag, color: "text-secondary" },
    { label: "سكربت حصري", value: "45+", icon: Zap, color: "text-accent" },
    { label: "عضو ديسكورد", value: "2.5k", icon: MessageSquare, color: "text-white" },
  ];

  const reviews = [
    { name: "عبدالله محمد", role: "صاحب خادم Legend RP", text: "أفضل سكربتات تعاملت معها على الإطلاق. الأداء ممتاز والدعم الفني سريع جداً.", avatar: "A" },
    { name: "فهد العتيبي", role: "مطور خوادم", text: "الاحترافية في الكود وتصميم واجهات المستخدم تجعل Not | Script في مستوى آخر تماماً.", avatar: "F" },
    { name: "سلطان خالد", role: "صاحب خادم ملوك العرب", text: "تجربة شراء رائعة، السكربتات تعمل بدون أي أخطاء والتركيب كان سهلاً جداً.", avatar: "S" },
  ];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 animated-grid opacity-30 [transform:rotateX(60deg)_translateZ(-200px)]" />
          <motion.div style={{ y, opacity }} className="absolute inset-0">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full animate-pulse-glow" />
            <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full animate-float" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020205]/50 to-[#020205]" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          className="relative z-10 space-y-12 max-w-5xl"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-luxury border-white/10 animate-float">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-xs font-black uppercase tracking-[0.3em] text-white/60">New Era of FiveM Development</span>
          </div>

          <div className="space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-9xl font-black tracking-tighter text-white leading-[0.9]"
            >
              PREMIUM <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-pulse-glow">RESOURCES</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-white/40 font-medium max-w-2xl mx-auto leading-relaxed"
            >
              بوابتك لعالم من الحصرية والاحترافية. صُممت لتعيد تعريف معايير خوادم FiveM العالمية.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-6 pt-8"
          >
            <Link 
              href="/products" 
              className="group relative px-10 py-5 rounded-[2rem] bg-white text-black font-black text-xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              <span className="relative z-10 flex items-center gap-3">
                <ShoppingBag size={22} />
                تصفح المتجر
                <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-500" />
              </span>
            </Link>
            <Link 
              href="/discord" 
              className="group px-10 py-5 rounded-[2rem] glass-luxury border-white/10 text-white font-black text-xl transition-all duration-500 hover:bg-white/5 hover:border-primary/50"
            >
              <span className="flex items-center gap-3">
                <Users size={22} className="group-hover:text-primary transition-colors" />
                مجتمعنا
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-[2px] h-12 bg-gradient-to-b from-primary to-transparent" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Scroll Down</span>
        </motion.div>
      </section>

      <div className="relative z-10 bg-[#020205] space-y-40 pb-40">
        {/* Stats Section */}
        <ScrollReveal>
          <section className="max-w-[1400px] mx-auto px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="group relative glass-luxury p-10 rounded-[3rem] text-center space-y-4 border-white/5 transition-all duration-700 hover:border-primary/20"
                >
                  <div className={`inline-flex p-4 rounded-2xl bg-white/5 ${stat.color} group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
                    <stat.icon size={32} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-4xl font-black text-white group-hover:text-primary transition-colors">{stat.value}</h3>
                    <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em]">{stat.label}</p>
                  </div>
                  {/* Hover Decoration */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[3rem]" />
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Featured Products */}
        <ScrollReveal>
          <section className="max-w-[1400px] mx-auto px-8 space-y-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary font-black uppercase tracking-[0.4em] text-xs">
                  <Star size={16} className="fill-primary" />
                  Most Wanted
                </div>
                <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
                  المنتجات <span className="text-neon-blue italic">الأكثر مبيعاً</span>
                </h2>
              </div>
              <Link href="/products" className="group flex items-center gap-4 text-white/40 hover:text-white transition-all duration-500 font-black text-lg">
                عرض المتجر بالكامل
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {products.slice(0, 3).map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Features / Why Us */}
        <ScrollReveal>
          <section className="max-w-[1400px] mx-auto px-8">
            <div className="relative glass-luxury rounded-[4rem] p-12 md:p-24 overflow-hidden border-white/5">
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full" />
              
              <div className="relative z-10 grid lg:grid-cols-2 gap-24 items-center">
                <div className="space-y-12">
                  <div className="space-y-4">
                    <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.1]">
                      لماذا نحن <br />
                      <span className="text-neon-purple">الأفضل؟</span>
                    </h2>
                    <p className="text-xl text-white/40 leading-relaxed font-medium">
                      نحن لا نطور سكربتات فقط، نحن نصنع تجربة متكاملة تجمع بين الأداء العالي والتصميم العصري لضمان تميز خادمك.
                    </p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-10">
                    {[
                      { title: "تطوير حصري", desc: "أكواد نظيفة ومبتكرة 100%.", icon: Zap, color: "text-primary" },
                      { title: "حماية AAA", desc: "تشفير وحماية بمستوى عالمي.", icon: Shield, color: "text-secondary" },
                      { title: "دعم متميز", desc: "مساعدة تقنية على مدار الساعة.", icon: MessageSquare, color: "text-accent" },
                      { title: "تحديثات", desc: "تطوير مستمر ومجاني للأبد.", icon: Rocket, color: "text-white" },
                    ].map((item, i) => (
                      <div key={i} className="group space-y-4">
                        <div className={`w-14 h-14 rounded-2xl glass-card flex items-center justify-center ${item.color} group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(124,77,255,0.2)] transition-all duration-500`}>
                          <item.icon size={28} />
                        </div>
                        <h4 className="text-white font-black text-xl">{item.title}</h4>
                        <p className="text-white/30 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="relative group">
                  <div className="aspect-square glass-luxury rounded-[3rem] flex items-center justify-center overflow-hidden border-white/5 transition-all duration-700 group-hover:rotate-3 group-hover:scale-105 shadow-2xl">
                    <Logo size="lg" className="scale-[1.5] group-hover:scale-[1.8] transition-all duration-1000" />
                    {/* Animated Scanning Line */}
                    <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 animate-scan" />
                  </div>
                  {/* Floating Decorations */}
                  <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -top-12 -right-12 w-32 h-32 glass-luxury rounded-full flex items-center justify-center border-white/10 shadow-xl">
                    <Zap size={40} className="text-secondary animate-pulse-glow" />
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Reviews Carousel */}
        <ScrollReveal>
          <section className="max-w-[1400px] mx-auto px-8 space-y-20">
            <div className="text-center space-y-4">
              <div className="flex justify-center items-center gap-3 text-accent font-black uppercase tracking-[0.4em] text-xs">
                <Quote size={16} className="fill-accent" />
                Our Clients
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white">قالوا <span className="text-neon-pink italic">عنا</span></h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {reviews.map((review, i) => (
                <div key={i} className="group relative glass-luxury p-12 rounded-[3rem] border-white/5 space-y-8 transition-all duration-500 hover:border-accent/30">
                  <Quote size={40} className="text-accent/20 group-hover:text-accent transition-colors duration-500" />
                  <p className="text-lg text-white/60 leading-relaxed font-medium italic">"{review.text}"</p>
                  <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                    <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center font-black text-2xl text-accent">
                      {review.avatar}
                    </div>
                    <div>
                      <h4 className="text-white font-black text-lg">{review.name}</h4>
                      <p className="text-white/30 text-xs font-bold uppercase tracking-widest">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* CTA Section */}
        <ScrollReveal>
          <section className="max-w-[1400px] mx-auto px-8 pb-20">
            <div className="relative glass-luxury rounded-[4rem] p-16 md:p-32 text-center space-y-12 overflow-hidden border-white/5 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10 space-y-8">
                <h2 className="text-5xl md:text-8xl font-black text-white leading-tight">
                  ابدأ رحلة <br />
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent italic">التميز الآن</span>
                </h2>
                <p className="text-xl md:text-2xl text-white/40 max-w-3xl mx-auto font-medium">
                  انضم إلى النخبة وارفع مستوى خادمك إلى آفاق جديدة مع Not | Script.
                </p>
                <div className="flex justify-center gap-6 pt-10">
                  <Link 
                    href="/products" 
                    className="group relative px-12 py-6 rounded-[2.5rem] bg-gradient-to-r from-primary to-accent text-white font-black text-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(124,77,255,0.4)]"
                  >
                    <span className="relative z-10 flex items-center gap-4">
                      احصل على سكربتك الأول
                      <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform duration-500" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
