"use client";

import { motion } from "framer-motion";
import { MessageSquare, Mail, HelpCircle, FileText, ExternalLink, ChevronDown, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const FAQItem = ({ q, a, i }: { q: string, a: string, i: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      className="glass-luxury rounded-3xl overflow-hidden border-white/5"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-8 flex items-center justify-between text-right group transition-all"
      >
        <span className="text-xl font-bold text-white group-hover:text-primary transition-colors">{q}</span>
        <div className={`w-10 h-10 rounded-xl glass-card flex items-center justify-center transition-transform duration-500 ${isOpen ? "rotate-180 bg-primary/20 text-primary" : "text-white/20"}`}>
          <ChevronDown size={20} />
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="p-8 pt-0 text-white/40 leading-relaxed font-medium text-lg border-t border-white/5 mt-2">
          {a}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function SupportPage() {
  const faqs = [
    { q: "كيف أحصل على السكربت بعد الشراء؟", a: "يتم تسليم السكربت فوراً وبشكل آلي عبر حسابك في المتجر ومن خلال بريدك الإلكتروني المسجل. ستجد رابط التحميل متاحاً في منطقة 'تحميلاتي' فور إتمام عملية الدفع بنجاح." },
    { q: "هل تقدمون خدمات التركيب؟", a: "نعم، نقدم خدمة التركيب مجاناً لأول مرة مع كل عملية شراء لضمان عمل السكربت بالشكل الصحيح في خادمك. يمكنك فتح تذكرة دعم بعد الشراء لطلب المساعدة." },
    { q: "ما هي سياسة الاسترجاع؟", a: "نظراً لطبيعة المنتجات الرقمية (سكربتات وملفات)، لا يمكن الاسترجاع بعد التحميل إلا في حال وجود خلل فني مثبت لا يمكن إصلاحه من قبل فريقنا التقني خلال فترة زمنية معقولة." },
    { q: "هل السكربتات مشفرة؟", a: "نحن نؤمن بالشفافية؛ معظم سكربتاتنا تأتي مفتوحة المصدر بالكامل (Open Source). بعض الأنظمة المعقدة قد تكون مشفرة جزئياً لحماية الملكية الفكرية، ولكن ملفات الإعدادات والواجهات تكون دائماً مفتوحة للتخصيص." },
    { q: "هل أحصل على تحديثات مجانية؟", a: "نعم، جميع المنتجات تشمل تحديثات مجانية مدى الحياة. بمجرد صدور نسخة جديدة، ستتمكن من تحميلها من حسابك دون أي تكاليف إضافية." },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-8 space-y-40 pb-40">
      {/* Header */}
      <section className="relative pt-20 text-center space-y-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-primary/5 blur-[120px] rounded-full -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-luxury text-[10px] font-black text-secondary uppercase tracking-[0.3em] border-secondary/20"
        >
          <Sparkles size={14} className="animate-pulse-glow" />
          Customer Support Center
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-9xl font-black text-white leading-tight tracking-tighter"
        >
          كيف يمكننا <br />
          <span className="text-neon-blue italic">مساعدتك؟</span>
        </motion.h1>
        
        <p className="text-xl md:text-2xl text-white/40 max-w-2xl mx-auto font-medium leading-relaxed">
          فريقنا التقني متواجد دائماً لضمان تجربة تطوير سلسة وخالية من المتاعب. اختر وسيلة التواصل المناسبة لك.
        </p>
      </section>

      {/* Contact Grid */}
      <div className="grid md:grid-cols-2 gap-10">
        <motion.a
          href="/discord"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-luxury p-16 rounded-[4rem] space-y-8 border-white/5 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full group-hover:bg-primary/10 transition-colors" />
          <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
            <MessageSquare size={40} />
          </div>
          <div className="space-y-4">
            <h3 className="text-4xl font-black text-white">مجتمع الديسكورد</h3>
            <p className="text-white/40 text-xl leading-relaxed font-medium">أسرع وسيلة للحصول على دعم فني مباشر، تبادل الخبرات مع المطورين، والاطلاع على آخر التحديثات.</p>
          </div>
          <div className="flex items-center gap-3 text-primary font-black text-lg uppercase tracking-widest pt-4 group-hover:gap-6 transition-all">
            فتح تذكرة دعم
            <ExternalLink size={24} />
          </div>
        </motion.a>

        <motion.a
          href="mailto:support@notscript.com"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-luxury p-16 rounded-[4rem] space-y-8 border-white/5 hover:border-secondary/40 transition-all duration-500 group relative overflow-hidden"
        >
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 blur-[80px] rounded-full group-hover:bg-secondary/10 transition-colors" />
          <div className="w-20 h-20 rounded-[2rem] bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
            <Mail size={40} />
          </div>
          <div className="space-y-4">
            <h3 className="text-4xl font-black text-white">البريد الإلكتروني</h3>
            <p className="text-white/40 text-xl leading-relaxed font-medium">للاستفسارات التجارية، التعاون، أو في حال واجهت مشاكل تتعلق بالدفع والوصول للحساب.</p>
          </div>
          <div className="flex items-center gap-3 text-secondary font-black text-lg uppercase tracking-widest pt-4 group-hover:gap-6 transition-all">
            ارسل بريداً الآن
            <ExternalLink size={24} />
          </div>
        </motion.a>
      </div>

      {/* FAQ Section */}
      <section className="space-y-24">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-[0.4em] text-xs">
            <HelpCircle size={20} />
            Common Questions
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white">الأسئلة <span className="text-neon-purple italic">الشائعة</span></h2>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} i={i} />
          ))}
        </div>
      </section>

      {/* Terms Box */}
      <section className="relative glass-luxury rounded-[4rem] p-16 md:p-32 text-center space-y-12 overflow-hidden border-white/5 group">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <FileText size={80} className="mx-auto text-white/5 group-hover:text-primary/20 transition-colors duration-1000" />
        <div className="space-y-6">
          <h2 className="text-4xl md:text-6xl font-black text-white">هل قرأت سياساتنا؟</h2>
          <p className="text-xl text-white/40 max-w-2xl mx-auto font-medium">نحن نحرص على حماية حقوقنا وحقوق عملائنا من خلال شروط خدمة واضحة وعادلة للجميع.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 relative z-10">
          <Link href="/terms" className="px-10 py-5 glass-card rounded-2xl text-white font-black text-lg hover:border-primary/50 transition-all">شروط الخدمة</Link>
          <Link href="/privacy" className="px-10 py-5 glass-card rounded-2xl text-white font-black text-lg hover:border-secondary/50 transition-all">سياسة الخصوصية</Link>
        </div>
      </section>
    </div>
  );
}
