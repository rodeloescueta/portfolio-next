"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { hero } from "@/lib/content";

const chips = [
  { href: "#projects", label: "Projects", icon: "▦" },
  { href: "#case-studies", label: "Case studies", icon: "◎" },
  { href: "/CV.pdf", label: "CV", icon: "↓" },
  { href: "#contact", label: "Contact", icon: "✉" },
];

// Mouse effect: the avatar tilts toward the cursor and a soft spotlight lights the grid under it.
// Plain DOM transforms + CSS variables, so it never depends on WebGL.
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const face = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, f = face.current;
    if (!el || !f || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
      const fr = f.getBoundingClientRect();
      tx = (e.clientX - (fr.left + fr.width / 2)) / window.innerWidth;
      ty = (e.clientY - (fr.top + fr.height / 2)) / window.innerHeight;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      f.style.transform = `perspective(700px) rotateY(${cx * 28}deg) rotateX(${-cy * 28}deg) translate3d(${cx * 14}px, ${cy * 14}px, 0)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={root} className="hero-spot relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-6 pb-16 text-center">
      <div ref={face} className="relative will-change-transform">
        <div className="absolute -inset-3 rounded-full bg-[var(--accent)] opacity-25 blur-2xl" />
        <Image src="/avatar.jpg" alt="Rodelo Escueta" width={200} height={200} priority
          className="relative h-40 w-40 rounded-full border-2 border-[var(--accent)] object-cover shadow-2xl sm:h-48 sm:w-48" />
        <span className="absolute -right-1 bottom-3 rounded-full border border-[var(--line2)] bg-[var(--bg2)] px-2 py-0.5 text-lg" aria-hidden>👋</span>
      </div>

      <p className="mt-8 text-lg text-[var(--muted)]">Hey, I&apos;m Rodelo</p>
      <h1 className="mt-2 max-w-[980px] text-[clamp(40px,7vw,84px)] leading-[1.02] font-bold tracking-[-0.04em]">
        {hero.headline[0]}<span className="text-[var(--accent)]">{hero.headline[1]}</span>{hero.headline[2]}
      </h1>
      <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
        {hero.lede.map((p, i) => (p.b ? <b key={i} className="font-medium text-[var(--text)]">{p.t}</b> : <span key={i}>{p.t}</span>))}
      </p>

      <nav aria-label="Jump to" className="mt-9 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {chips.map((c) => (
          <a key={c.label} href={c.href}
            className="group flex min-w-[118px] flex-col items-center gap-1.5 rounded-xl border border-[var(--line2)] bg-[var(--bg2)] px-4 py-3.5 text-sm no-underline transition-colors hover:border-[var(--accent)]">
            <span className="mono text-[var(--accent)]" aria-hidden>{c.icon}</span>
            <span className="text-[var(--text)]">{c.label}</span>
          </a>
        ))}
      </nav>

      <a href="#projects" className="mono absolute bottom-6 text-[11px] text-[var(--dim)] no-underline hover:text-[var(--text)]">scroll ↓</a>
    </section>
  );
}
