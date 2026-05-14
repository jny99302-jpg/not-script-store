"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function BackgroundFX() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 80, damping: 20, mass: 0.6 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 24;
      mx.set(x);
      my.set(y);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-ns-gradient" />
      <div className="absolute inset-0 opacity-60 ns-grid" />

      <motion.div
        className="absolute -left-24 top-20 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{
          x: sx,
          y: sy,
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,79,216,.9), rgba(255,79,216,0) 60%)",
        }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-10 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          x: sx,
          y: sy,
          background:
            "radial-gradient(circle at 60% 40%, rgba(124,77,255,.9), rgba(124,77,255,0) 60%)",
        }}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/2 top-[72%] h-[460px] w-[460px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          x: sx,
          y: sy,
          background:
            "radial-gradient(circle at 50% 50%, rgba(58,169,255,.8), rgba(58,169,255,0) 62%)",
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

