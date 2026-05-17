"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowRight, Ghost } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 space-y-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20 
        }}
        className="relative"
      >
        <div className="text-[12rem] font-black text-white/5 select-none">404</div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Ghost size={120} className="text-primary animate-float" />
        </div>
      </motion.div>

      <div className="space-y-4 relative z-10">
        <h1 className="text-4xl font-black text-white">عذراً، الصفحة غير موجودة</h1>
        <p className="text-white/40 max-w-md mx-auto">
          يبدو أنك تهت في عالم السكربتات. الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Link 
          href="/" 
          className="group flex items-center gap-2 bg-white text-black px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all"
        >
          <Home size={20} />
          العودة للرئيسية
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  );
}
