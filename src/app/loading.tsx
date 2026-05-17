"use client";

import { motion } from "framer-motion";
import { Logo } from "@/components/Logo";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#020205]">
      {/* Background Grid */}
      <div className="absolute inset-0 animated-grid opacity-10" />
      
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Logo size="lg" />
        </motion.div>
        
        <div className="mt-16 relative w-80">
          {/* Progress Bar Container */}
          <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ 
                duration: 2.5, 
                ease: "easeInOut",
                repeat: Infinity
              }}
              className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
            />
          </div>
          
          {/* Glow Effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-20 bg-primary/20 blur-3xl -z-10 animate-pulse" />
        </div>
        
        <div className="mt-8 flex flex-col items-center gap-2">
          <motion.p
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/40 text-[10px] font-black uppercase tracking-[0.6em]"
          >
            Establishing Secure Connection
          </motion.p>
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                className="w-1 h-1 bg-primary rounded-full"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Luxury Orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full" />
    </div>
  );
}
