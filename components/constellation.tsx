"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// ~60 dim dots drifting slowly, with faint lines between dots that come close.
// Pauses when the tab is hidden; draws one still frame under prefers-reduced-motion.
// Off on case study pages, where it would sit behind long-form text.
export default function Constellation() {
  const ref = useRef<HTMLCanvasElement>(null);
  const off = usePathname().startsWith("/work");

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (off || !c || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const N = window.innerWidth < 640 ? 36 : 60;
    const LINK = 140;
    const pts = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12, r: 0.8 + Math.random() * 1.2 }));

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr; c.style.width = `${w}px`; c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts.forEach((p) => { if (p.x > 1) { p.x *= w; p.y *= h; } else { p.x *= w; p.y *= h; } });
    };
    const colors = () => {
      const light = document.documentElement.classList.contains("light");
      return light ? { dot: "rgba(18,18,18,0.28)", line: "18,18,18" } : { dot: "rgba(232,234,237,0.35)", line: "232,234,237" };
    };

    const draw = () => {
      const { dot, line } = colors();
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < N; i++) {
        const a = pts[i];
        for (let j = i + 1; j < N; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${line},${0.12 * (1 - d / LINK)})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = dot;
      for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
    };
    const step = () => {
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    resize();
    const onResize = () => { pts.forEach((p) => { p.x = (p.x / w); p.y = (p.y / h); }); resize(); if (reduce) draw(); };
    window.addEventListener("resize", onResize);
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(step); };
    document.addEventListener("visibilitychange", onVis);
    if (reduce) draw(); else raf = requestAnimationFrame(step);
    const mo = new MutationObserver(() => reduce && draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); document.removeEventListener("visibilitychange", onVis); mo.disconnect(); };
  }, [off]);

  if (off) return null;
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
}
