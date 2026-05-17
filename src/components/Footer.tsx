import { Logo } from "./Logo";
import { Mail, MessageSquare, Twitter, Github, Youtube } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5 bg-black/40 pt-20 pb-10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Logo size="sm" />
            <p className="text-white/50 leading-relaxed max-w-xs">
              الوجهة الأولى لسكربتات FiveM الحصرية والاحترافية. بنينا Not | Script لنقدم أفضل تجربة تطوير للخوادم الجادة.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 glass rounded-lg hover:text-primary transition-colors"><Twitter size={20} /></Link>
              <Link href="#" className="p-2 glass rounded-lg hover:text-primary transition-colors"><Github size={20} /></Link>
              <Link href="#" className="p-2 glass rounded-lg hover:text-primary transition-colors"><Youtube size={20} /></Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-white/50">
              <li><Link href="/products" className="hover:text-primary transition-colors">المتجر</Link></li>
              <li><Link href="/showcase" className="hover:text-primary transition-colors">معرض الأعمال</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">من نحن</Link></li>
              <li><Link href="/discord" className="hover:text-primary transition-colors">مجتمع الديسكورد</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">الدعم والخدمات</h4>
            <ul className="space-y-4 text-white/50">
              <li><Link href="/support" className="hover:text-primary transition-colors">مركز المساعدة</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">الشروط والأحكام</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">سياسة الخصوصية</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">تواصل معنا</h4>
            <div className="space-y-4">
              <a href="mailto:support@notscript.com" className="flex items-center gap-3 text-white/50 hover:text-primary transition-colors">
                <Mail size={18} />
                <span>support@notscript.com</span>
              </a>
              <Link href="/support" className="flex items-center gap-3 text-white/50 hover:text-primary transition-colors">
                <MessageSquare size={18} />
                <span>فتح تذكرة دعم</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Not | Script. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-6 opacity-30 grayscale hover:grayscale-0 transition-all cursor-help" title="Secure Payment via Stripe" />
            <div className="flex gap-2 opacity-30">
              <span className="text-[10px] border border-white/20 px-2 py-0.5 rounded uppercase">Visa</span>
              <span className="text-[10px] border border-white/20 px-2 py-0.5 rounded uppercase">MasterCard</span>
              <span className="text-[10px] border border-white/20 px-2 py-0.5 rounded uppercase">Apple Pay</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
