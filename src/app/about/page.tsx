"use client";

import { motion } from "framer-motion";
import { Shield, Users, Zap, MessageSquare, Heart, Code } from "lucide-react";

export default function AboutPage() {
  const values = [
    { title: "الجودة أولاً", desc: "نحن لا نرضى إلا بالأفضل، كل سطر برمجي نكتبه مدروس بعناية.", icon: Code },
    { title: "الابتكار المستمر", desc: "نسعى دائماً لتقديم أفكار خارج الصندوق لتمييز خادمك.", icon: Zap },
    { title: "دعم حقيقي", desc: "فريقنا متواجد ليس فقط للبيع، بل لضمان نجاح مشروعك.", icon: MessageSquare },
    { title: "مجتمعنا", desc: "نحن نؤمن بقوة المجتمع ونستمع دائماً لاقتراحاتكم.", icon: Users },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 space-y-20">
      <section className="text-center space-y-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white"
        >
          قصة <span className="neon-text-pink">Not | Script</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-white/50 leading-relaxed max-w-3xl mx-auto"
        >
          بدأنا كفريق تطوير صغير بشغف كبير لتحسين تجربة FiveM، واليوم نحن هنا لنقدم لك خلاصة خبرتنا في عالم البرمجة والتصميم.
        </motion.p>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass p-10 rounded-[2.5rem] space-y-4"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mb-4">
            <Shield size={24} />
          </div>
          <h2 className="text-2xl font-bold text-white">مهمتنا</h2>
          <p className="text-white/50 leading-relaxed">
            توفير بيئة تطوير آمنة واحترافية لأصحاب الخوادم، من خلال تقديم سكربتات عالية الجودة، خالية من الأخطاء، وسهلة الاستخدام.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass p-10 rounded-[2.5rem] space-y-4"
        >
          <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary mb-4">
            <Heart size={24} />
          </div>
          <h2 className="text-2xl font-bold text-white">رؤيتنا</h2>
          <p className="text-white/50 leading-relaxed">
            أن نصبح المرجع الأول والموثوق لكل من يبحث عن التميز في عالم FiveM على المستوى العالمي.
          </p>
        </motion.div>
      </div>

      <section className="space-y-12">
        <h2 className="text-3xl font-black text-white text-center">قيمنا الأساسية</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl text-center space-y-4 hover:border-primary/30 transition-colors group"
            >
              <div className="inline-flex p-4 rounded-2xl bg-white/5 text-white/30 group-hover:text-primary group-hover:bg-primary/10 transition-all">
                <v.icon size={28} />
              </div>
              <h4 className="text-white font-bold">{v.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="glass rounded-[3rem] p-12 text-center space-y-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
        <h2 className="text-3xl font-bold text-white relative z-10">هل لديك استفسار؟</h2>
        <p className="text-white/50 relative z-10">نحن دائماً هنا للاستماع إليك ومساعدتك في مشروعك القادم.</p>
        <div className="flex justify-center gap-4 relative z-10">
          <a href="mailto:support@notscript.com" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all">تواصل معنا</a>
        </div>
      </section>
    </div>
  );
}
