"use client";

import { useEffect, useMemo, useState } from "react";

type Pt = { x: number; y: number };

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function CursorFX() {
  const [pos, setPos] = useState<Pt>({ x: -100, y: -100 });
  const [smooth, setSmooth] = useState<Pt>({ x: -100, y: -100 });
  const [down, setDown] = useState(false);

  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      Promise.resolve().then(() => setSmooth(pos));
      return;
    }

    let raf = 0;
    const tick = () => {
      setSmooth((p) => ({ x: lerp(p.x, pos.x, 0.22), y: lerp(p.y, pos.y, 0.22) }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pos, reducedMotion]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
      <div
        className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{ left: pos.x, top: pos.y }}
      />
      <div
        className="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-white/5 backdrop-blur-md transition-transform duration-150"
        style={{
          left: smooth.x,
          top: smooth.y,
          transform: `translate(-50%, -50%) scale(${down ? 0.85 : 1})`,
          boxShadow:
            "0 0 0 1px rgba(255,79,216,.25), 0 0 50px rgba(124,77,255,.20), 0 0 80px rgba(58,169,255,.12)",
        }}
      />
    </div>
  );
}

