"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// Smooth cursor in the spirit of Magic UI's SmoothCursor: a small dot that follows the pointer
// on a spring and grows over links and buttons. Only on devices with a fine pointer that hover;
// phones and tablets keep the native cursor. Off under prefers-reduced-motion.
export default function SmoothCursor() {
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setOn(true);
    document.documentElement.classList.add("smooth-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target as Element | null;
      setHot(!!t?.closest("a, button, [role=tab], [role=button], input, textarea, [data-cursor]"));
    };
    const dn = () => setDown(true), up = () => setDown(false);
    const leave = () => { x.set(-100); y.set(-100); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn); window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("smooth-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn); window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!on) return null;
  return (
    <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[200] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-difference"
      style={{ x: sx, y: sy, backgroundColor: "#ffffff" }}
      animate={{ width: hot ? 38 : 12, height: hot ? 38 : 12, opacity: hot ? 0.9 : 1, scale: down ? 0.8 : 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }} />
  );
}
