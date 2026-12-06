"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Slide = { src: string; label: string; href: string; note: string };

export default function SiteCarousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setI((n) => (n + 1) % slides.length), 4500);
    return () => clearTimeout(id);
  }, [i, paused, reduce, slides.length]);

  const s = slides[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${s.label}`}
        className="relative block aspect-[16/9] overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div key={s.src} className="absolute inset-0"
            initial={reduce ? false : { opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <Image src={s.src} alt={`${s.label} homepage`} fill className="object-cover object-top" sizes="(min-width: 768px) 560px, 100vw" />
          </motion.div>
        </AnimatePresence>
        <span className="mono absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] text-white backdrop-blur-sm">{s.label} ↗</span>
      </a>
      <div className="mt-3 flex items-start justify-between gap-4">
        <p className="min-h-10 text-[13px] leading-relaxed text-[var(--muted)]">{s.note}</p>
        <div className="flex shrink-0 gap-1.5 pt-1" role="tablist" aria-label="Choose a site">
          {slides.map((x, n) => (
            <button key={x.label} role="tab" aria-selected={n === i} aria-label={x.label} onClick={() => setI(n)}
              className="h-1.5 cursor-pointer rounded-full transition-all"
              style={{ width: n === i ? 22 : 8, background: n === i ? "var(--accent)" : "var(--line2)" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
