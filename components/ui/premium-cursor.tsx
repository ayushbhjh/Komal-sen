"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function PremiumCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { damping: 22, stiffness: 180, mass: 0.4 });
  const smoothY = useSpring(y, { damping: 22, stiffness: 180, mass: 0.4 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      x.set(event.clientX - 120);
      y.set(event.clientY - 120);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(201,173,120,0.2),transparent_60%)] blur-2xl md:block"
    />
  );
}
