"use client";

import { motion } from "framer-motion";
import { MessageSquare, Mail, HelpCircle, FileText, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function SupportPage() {
  const faqs = [
    { q: "كيف أحصل على السكربت بعد الشراء؟", a: "يتم تسليم السكربت فوراً وبشكل آلي عبر حسابك في المتجر ومن خلال بريدك الإلكتروني." },
    { q: "هل تقدمون خدمات التركيب؟", a: "نعم، نقدم خدمة التركيب مجاناً لأول مرة مع كل عملية شراء." },
    { q: "ما هي سياسة الاسترجاع؟", a: "نظراً لطبيعة المنتجات الرقمية، لا يمكن الاسترجاع بعد التحميل إلا في حال وجود خلل فني لا يمكن إصلاحه." },
    { q: "هل السكربتات مشفرة؟", a: "بعض السكربتات تأتي مفتوحة المصدر بالكامل، وبعضها الآخر مشفر جزئياً لحماية الحقوق مع بقاء ملف الإعدادات مفتوحاً." },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 space-y-20">
      <section className="text-center space-y-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white"
        >
          مركز <span className="neon-text-pink">الدعم</span>
        </motion.h1>
        <p className="text-xl text-white/50">نحن هنا لمساعدتك في أي وقت. اختر الطريقة التي تفضلها للتواصل معنا.</p>
      </section>

      <div className="grid sm:grid-cols-2 gap-6">
        <motion.a
          href="/discord"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-8 rounded-3xl space-y-4 hover:border-primary/30 transition-all group"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <MessageSquare size={24} />
          </div>
          <h3 className="text-xl font-bold text-white">تذاكر الدعم (Discord)</h3>
          <p className="text-white/40 text-sm">أسرع طريقة للحصول على مساعدة فنية من فريقنا المتخصص.</p>
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            فتح تذكرة الآن
            <ExternalLink size={16} />
          </div>
        </motion.a>

        <motion.a
          href="mailto:support@notscript.com"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-8 rounded-3xl space-y-4 hover:border-secondary/30 transition-all group"
        >
          <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
            <Mail size={24} />
          </div>
          <h3 className="text-xl font-bold text-white">الدعم عبر البريد</h3>
          <p className="text-white/40 text-sm">للاستفسارات التجارية والتعاون أو المشاكل المتعلقة بالدفع.</p>
          <div className="flex items-center gap-2 text-secondary font-bold text-sm">
            support@notscript.com
            <ExternalLink size={16} />
          </div>
        </motion.a>
      </div>

      <section className="space-y-10">
        <div className="flex items-center gap-3 text-2xl font-black text-white">
          <HelpCircle className="text-primary" />
          الأسئلة الشائعة
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl space-y-2"
            >
              <h4 className="text-white font-bold">{faq.q}</h4>
              <p className="text-white/40 text-sm leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="glass rounded-[3rem] p-12 text-center space-y-6">
        <FileText size={48} className="mx-auto text-white/10" />
        <h2 className="text-2xl font-bold text-white">هل تحتاج لقراءة الشروط؟</h2>
        <p className="text-white/50">تأكد من مراجعة سياسة الاستخدام والخصوصية قبل عملية الشراء.</p>
        <div className="flex justify-center gap-4">
          <Link href="/terms" className="text-primary font-bold hover:underline">شروط الخدمة</Link>
          <span className="text-white/20">|</span>
          <Link href="/privacy" className="text-primary font-bold hover:underline">سياسة الخصوصية</Link>
        </div>
      </section>
    </div>
  );
}
