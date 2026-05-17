import { Logo } from "./Logo";
import { Mail, MessageSquare, ShieldCheck, CreditCard, Headphones, Zap } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative mt-40 pt-20 pb-10 overflow-hidden bg-gradient-to-t from-black via-[#020205] to-transparent">
      {/* Top Border Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent shadow-[0_0_20px_rgba(124,77,255,0.3)]" />
      
      {/* Decorative Orbs */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-8">
        {/* Features Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 p-8 glass-luxury rounded-[3rem] border-white/5">
          {[
            { icon: Zap, title: "تحميل فوري", desc: "احصل على ملفاتك مباشرة بعد الشراء" },
            { icon: ShieldCheck, title: "حماية كاملة", desc: "نظام حماية وتشفير عالي المستوى" },
            { icon: Headphones, title: "دعم فني 24/7", desc: "فريقنا متواجد دائماً لمساعدتك" },
            { icon: CreditCard, title: "دفع آمن", desc: "نقبل جميع وسائل الدفع العالمية" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                <item.icon size={24} className="group-hover:animate-pulse-glow" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">{item.title}</h4>
                <p className="text-white/40 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <Logo size="sm" />
            <p className="text-white/40 leading-relaxed max-w-xs text-sm">
              Not | Script هي الوجهة الأولى والموثوقة لأصحاب خوادم FiveM الباحثين عن التميز والاحترافية في البرمجة والتصميم.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Youtube].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 glass-card rounded-xl flex items-center justify-center text-white/40 hover:text-primary hover:border-primary/50 transition-all duration-500">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-lg uppercase tracking-widest">روابط سريعة</h4>
            <ul className="space-y-4">
              {[
                { label: "المتجر", href: "/products" },
                { label: "معرض الأعمال", href: "/showcase" },
                { label: "من نحن", href: "/about" },
                { label: "مجتمع الديسكورد", href: "/discord" },
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-white/40 hover:text-white hover:pl-2 transition-all duration-300 flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-lg uppercase tracking-widest">الدعم والخدمات</h4>
            <ul className="space-y-4">
              {[
                { label: "مركز المساعدة", href: "/support" },
                { label: "الشروط والأحكام", href: "/terms" },
                { label: "سياسة الخصوصية", href: "/privacy" },
                { label: "الأسئلة الشائعة", href: "/faq" },
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-white/40 hover:text-white hover:pl-2 transition-all duration-300 flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/40 group-hover:bg-secondary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-lg uppercase tracking-widest">تواصل معنا</h4>
            <div className="space-y-6">
              <a href="mailto:support@notscript.com" className="flex items-center gap-4 group p-4 glass-card rounded-2xl hover:border-primary/50 transition-all duration-500">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 uppercase font-black">البريد الإلكتروني</p>
                  <p className="text-sm text-white/60 group-hover:text-white transition-colors">support@notscript.com</p>
                </div>
              </a>
              <Link href="/support" className="flex items-center gap-4 group p-4 glass-card rounded-2xl hover:border-accent/50 transition-all duration-500">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 uppercase font-black">الدعم الفني</p>
                  <p className="text-sm text-white/60 group-hover:text-white transition-colors">فتح تذكرة جديدة</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white/30 text-xs font-medium">
            © {new Date().getFullYear()} Not | Script. جميع الحقوق محفوظة لشركة التطوير العالمية.
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-6" />
            </div>
            <div className="flex gap-3">
              {['Visa', 'MasterCard', 'Apple Pay', 'PayPal'].map((pay, i) => (
                <span key={i} className="px-3 py-1 rounded-lg border border-white/10 text-[10px] text-white/30 font-black uppercase tracking-tighter">
                  {pay}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
