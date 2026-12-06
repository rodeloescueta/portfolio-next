"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import CountUp from "@/components/count-up";
import { hero, stats } from "@/lib/content";

const chips = [
  { href: "#projects", label: "Projects", icon: "▦" },
  { href: "#case-studies", label: "Case studies", icon: "◎" },
  { href: "/CV.pdf", label: "CV", icon: "↓" },
  { href: "#contact", label: "Contact", icon: "✉" },
];

// Avatar tilts toward the cursor (max 6°, always a perfect circle) and the 👋 waves on load
// and when the pointer comes near. Nothing moves under prefers-reduced-motion.
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const wave = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current, f = face.current, w = wave.current;
    if (!el || !f || !w || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const doWave = () => { w.classList.remove("waving"); void w.offsetWidth; w.classList.add("waving"); };
    const t0 = setTimeout(doWave, 500);
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, near = false;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
      const fr = f.getBoundingClientRect();
      const dx = e.clientX - (fr.left + fr.width / 2), dy = e.clientY - (fr.top + fr.height / 2);
      tx = Math.max(-1, Math.min(1, dx / (window.innerWidth / 2)));
      ty = Math.max(-1, Math.min(1, dy / (window.innerHeight / 2)));
      const isNear = Math.hypot(dx, dy) < fr.width * 1.1;
      if (isNear && !near) doWave();
      near = isNear;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cx += (tx - cx) * 0.1; cy += (ty - cy) * 0.1;
      f.style.transform = `perspective(900px) rotateY(${cx * 6}deg) rotateX(${-cy * 6}deg)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { clearTimeout(t0); window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={root} className="hero-spot relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-6 pt-12 pb-12 text-center">
      <div ref={face} className="relative will-change-transform">
        <div className="absolute -inset-3 rounded-full bg-[var(--accent)] opacity-25 blur-2xl" />
        <Image src="/avatar.jpg" alt="Rodelo Escueta" width={128} height={128} priority
          className="relative aspect-square h-24 w-24 shrink-0 rounded-full border-2 border-[var(--accent)] object-cover shadow-2xl sm:h-28 sm:w-28" />
        <span className="absolute -right-3 -bottom-1 rounded-full border border-[var(--line2)] bg-[var(--bg2)] px-1.5 py-0.5 text-base" aria-hidden>
          <span ref={wave} className="inline-block origin-[70%_80%]">👋</span>
        </span>
      </div>

      <p className="mt-6 text-lg text-[var(--muted)]">Hey, I&apos;m Rodelo</p>
      <h1 className="mt-2 max-w-[980px] text-[clamp(40px,7vw,84px)] leading-[1.02] font-bold tracking-[-0.04em]">
        {hero.headline[0]}<span className="text-[var(--accent)]">{hero.headline[1]}</span>{hero.headline[2]}
      </h1>
      <p className="mt-5 max-w-[640px] text-base leading-relaxed text-balance text-[var(--muted)] sm:text-lg">
        {hero.lede.map((p, i) => (p.b ? <b key={i} className="font-medium text-[var(--text)]">{p.t}</b> : <span key={i}>{p.t}</span>))}
      </p>

      <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 sm:flex sm:gap-10">
        {stats.map((s) => (
          <div key={s.k} className="flex flex-col items-center">
            <dt className="sr-only">{s.k}</dt>
            <dd className="order-first text-[28px] leading-none font-bold tracking-tight tabular-nums text-[var(--text)]"><CountUp value={s.v} /></dd>
            <span className="mono mt-1.5 text-[12px] text-[var(--muted)]" aria-hidden>{s.k}</span>
          </div>
        ))}
      </dl>

      <nav aria-label="Jump to" className="mt-9 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {chips.map((c) => (
          <a key={c.label} href={c.href}
            className="group flex min-w-[118px] flex-col items-center gap-1.5 rounded-xl border border-[var(--line2)] bg-[var(--bg2)] px-4 py-3.5 text-sm no-underline transition-colors hover:border-[var(--accent)]">
            <span className="mono text-[var(--accent)]" aria-hidden>{c.icon}</span>
            <span className="text-[var(--text)]">{c.label}</span>
          </a>
        ))}
      </nav>

    </section>
  );
}
