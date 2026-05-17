"use client";

import { motion } from "framer-motion";
import { Shield, Users, Zap, MessageSquare, Heart, Code, Target, Rocket, Trophy, Globe } from "lucide-react";

const ScrollReveal = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, cubicBezier: [0.23, 1, 0.32, 1] }}
  >
    {children}
  </motion.div>
);

export default function AboutPage() {
  const values = [
    { title: "دقة التنفيذ", desc: "نكتب كوداً نظيفاً يركز على الأداء العالي واستهلاك الموارد الأدنى.", icon: Code, color: "text-primary" },
    { title: "الابتكار الرقمي", desc: "نبتكر حلولاً لم يسبق لها مثيل لنجعل خادمك يتفوق على المنافسين.", icon: Rocket, color: "text-secondary" },
    { title: "دعم لا يتوقف", desc: "فريقنا معك في كل خطوة، من التركيب وحتى التشغيل والنجاح.", icon: MessageSquare, color: "text-accent" },
    { title: "رؤية عالمية", desc: "نطور بمعايير عالمية لتناسب تطلعات أصحاب الخوادم المحترفين.", icon: Globe, color: "text-white" },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-8 space-y-40 pb-40">
      {/* Hero Section */}
      <section className="relative pt-20 text-center space-y-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-primary/5 blur-[120px] rounded-full -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-luxury text-[10px] font-black text-primary uppercase tracking-[0.3em] border-primary/20"
        >
          <Target size={14} className="animate-pulse-glow" />
          Our Mission & Vision
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-9xl font-black text-white leading-[0.9] tracking-tighter"
        >
          نحن نصنع <br />
          <span className="text-neon-purple italic">المستحيل</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-white/40 leading-relaxed max-w-3xl mx-auto font-medium"
        >
          بدأت رحلة Not | Script بشغف لتحويل عالم FiveM إلى تجربة رقمية لا تُنسى. اليوم، نحن نقود ثورة في تطوير السكربتات والأنظمة الاحترافية.
        </motion.p>
      </section>

      {/* Story Grid */}
      <div className="grid md:grid-cols-2 gap-10">
        <ScrollReveal>
          <div className="glass-luxury p-16 rounded-[4rem] border-white/5 space-y-8 relative overflow-hidden group h-full">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full" />
            <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
              <Trophy size={32} />
            </div>
            <h2 className="text-4xl font-black text-white">مهمتنا</h2>
            <p className="text-white/40 text-xl leading-relaxed font-medium">
              تمكين أصحاب الخوادم من بناء مجتمعات ناجحة ومستقرة من خلال تزويدهم بأدوات تطويرية متطورة، آمنة، وسهلة الاستخدام، ترفع من قيمة التجربة النهائية للاعبين.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass-luxury p-16 rounded-[4rem] border-white/5 space-y-8 relative overflow-hidden group h-full">
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 blur-[80px] rounded-full" />
            <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center text-secondary mb-4 group-hover:scale-110 transition-transform">
              <Heart size={32} />
            </div>
            <h2 className="text-4xl font-black text-white">رؤيتنا</h2>
            <p className="text-white/40 text-xl leading-relaxed font-medium">
              أن نكون المعيار العالمي الأول للجودة في تطوير FiveM، وأن نساهم في خلق بيئة تقنية متكاملة تدفع حدود الإبداع والابتكار في عالم الألعاب الإلكترونية.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Values Section */}
      <section className="space-y-24">
        <div className="text-center space-y-4">
          <div className="text-accent font-black uppercase tracking-[0.4em] text-xs">Our Core Values</div>
          <h2 className="text-5xl md:text-7xl font-black text-white">القيم التي <span className="text-neon-pink italic">تحركنا</span></h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <ScrollReveal key={i}>
              <div className="glass-luxury p-12 rounded-[3rem] border-white/5 text-center space-y-6 hover:border-primary/30 transition-all duration-500 group h-full">
                <div className={`inline-flex p-6 rounded-[2rem] bg-white/5 ${v.color} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(124,77,255,0.1)]`}>
                  <v.icon size={36} />
                </div>
                <h4 className="text-2xl font-black text-white">{v.title}</h4>
                <p className="text-white/30 leading-relaxed font-medium">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <ScrollReveal>
        <section className="relative glass-luxury rounded-[4rem] p-16 md:p-32 text-center space-y-10 overflow-hidden border-white/5 group">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <h2 className="text-4xl md:text-6xl font-black text-white relative z-10">هل أنت مستعد للانطلاق؟</h2>
          <p className="text-xl text-white/40 relative z-10 max-w-2xl mx-auto font-medium">نحن نؤمن بأن كل خادم لديه القدرة على أن يكون عظيماً. دعنا نساعدك في تحقيق ذلك.</p>
          <div className="flex justify-center gap-6 relative z-10 pt-6">
            <a href="mailto:support@notscript.com" className="px-12 py-6 bg-white text-black rounded-[2rem] font-black text-xl hover:scale-105 transition-all shadow-[0_10px_30px_rgba(255,255,255,0.1)]">تواصل مع فريقنا</a>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
