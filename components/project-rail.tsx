"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export type RailCard = {
  key: string;
  kicker: string;
  title: string;
  text: string;
  images: string[]; // more than one = slow crossfade
  href?: string;
  external?: boolean;
  badge?: string;
  links?: { label: string; href: string }[];
};

function Cover({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (images.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % images.length), 3200);
    return () => clearInterval(id);
  }, [images.length]);
  return (
    <>
      {images.map((src, n) => (
        <Image key={src} src={src} alt={n === i ? alt : ""} fill sizes="(min-width: 768px) 340px, 80vw"
          className="object-cover object-left-top transition-opacity duration-700 group-hover:scale-[1.04]"
          style={{ opacity: n === i ? 1 : 0, transitionProperty: "opacity, transform", transitionDuration: "700ms, 600ms" }} />
      ))}
    </>
  );
}

function CardBody({ c }: { c: RailCard }) {
  return (
    <>
      <div className="px-5 pt-5">
        <div className="flex items-center gap-2">
          {c.badge && <span className="mono rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10.5px] font-medium text-black">{c.badge}</span>}
          <span className="mono truncate text-[11.5px] text-[var(--muted)]">{c.kicker}</span>
        </div>
        <h3 className="mt-2 text-[24px] leading-tight font-bold tracking-tight text-[var(--text)]">{c.title}</h3>
      </div>
      {/* app peek: screenshot anchored top-left, cropped like a window behind the card */}
      <div className="relative mx-5 mt-4 min-h-0 flex-1 overflow-hidden rounded-t-lg border border-b-0 border-[var(--line2)] bg-[var(--bg)] shadow-[0_-8px_30px_rgba(0,0,0,0.35)]">
        <Cover images={c.images} alt={`${c.title} screenshot`} />
      </div>
      <div className="border-t border-[var(--line2)] bg-[var(--bg2)] p-5">
        <p className="line-clamp-3 text-[13.5px] leading-relaxed text-[var(--muted)]">{c.text}</p>
        {c.links ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {c.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                className="mono rounded-full border border-[var(--line2)] px-2 py-0.5 text-[10.5px] text-[var(--text)] no-underline hover:border-[var(--accent)]">{l.label} ↗</a>
            ))}
          </div>
        ) : c.href ? (
          <span className="mono mt-3 inline-block text-[12px] text-[var(--text)] group-hover:text-[var(--accent)]">{c.badge ? "Read the case study →" : "Visit ↗"}</span>
        ) : null}
      </div>
    </>
  );
}

// Coverflow: the active card is sharp and centered; neighbours are smaller, faded and blurred.
// Clicking a side card centers it; clicking the centered card follows its link.
export default function ProjectRail({ cards }: { cards: RailCard[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const n = cards.length;
  // Circular: wraps past either end, so both sides always show neighbours.
  const go = (d: number) => setActive((i) => (((i + d) % n) + n) % n);
  const offset = (i: number) => {
    const o = (((i - active) % n) + n) % n;
    return o > n / 2 ? o - n : o;
  };

  const look = (off: number) => {
    const a = Math.abs(off);
    if (a === 0) return { x: "0%", scale: 1, opacity: 1, blur: 0, z: 30 };
    if (a === 1) return { x: `${off * 68}%`, scale: 0.84, opacity: 0.55, blur: 2, z: 20 };
    if (a === 2) return { x: `${Math.sign(off) * 118}%`, scale: 0.7, opacity: 0.22, blur: 4, z: 10 };
    return { x: `${Math.sign(off) * 150}%`, scale: 0.6, opacity: 0, blur: 6, z: 0 };
  };

  return (
    <div
      role="region" aria-roledescription="carousel" aria-label="Projects" tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      className="outline-none"
    >
      <motion.div
        className="relative mx-auto h-[460px] w-full touch-pan-y sm:h-[480px]"
        drag={reduce ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.18}
        onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
      >
        {cards.map((c, i) => {
          const off = offset(i), l = look(off), isActive = off === 0;
          const cls = "group flex h-full flex-col overflow-hidden rounded-[18px] border bg-[var(--bg2)] no-underline transition-colors " + (isActive ? "border-[var(--line2)] hover:border-[var(--accent)]" : "border-[var(--line)]");
          const inner = isActive && c.href
            ? (c.external ? <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls}><CardBody c={c} /></a> : <Link href={c.href} className={cls}><CardBody c={c} /></Link>)
            : <div className={cls}><CardBody c={c} /></div>;
          return (
            <motion.div
              key={c.key}
              className="absolute top-0 left-1/2 h-full w-[78vw] max-w-[340px]"
              style={{ zIndex: l.z, marginLeft: "calc(min(39vw, 170px) * -1)", pointerEvents: Math.abs(off) > 2 ? "none" : "auto", cursor: isActive ? "auto" : "pointer" }}
              initial={false}
              animate={{ x: l.x, scale: l.scale, opacity: l.opacity, filter: `blur(${l.blur}px)` }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
              onClickCapture={(e) => { if (!isActive) { e.preventDefault(); e.stopPropagation(); setActive(i); } }}
              aria-hidden={!isActive}
            >
              {inner}
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <span className="mono text-[12px] text-[var(--muted)]" aria-live="polite">
          <span className="text-[var(--text)]">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
        </span>
        <div className="flex flex-wrap justify-center gap-1.5">
          {cards.map((c, i) => (
            <button key={c.key} onClick={() => setActive(i)} aria-label={`Show ${c.title}`} aria-current={i === active}
              className="h-1.5 cursor-pointer rounded-full transition-all"
              style={{ width: i === active ? 22 : 8, background: i === active ? "var(--accent)" : "var(--line2)" }} />
          ))}
        </div>
        <div className="flex gap-2">
          {([-1, 1] as const).map((d) => (
            <button key={d} onClick={() => go(d)}
              aria-label={d === -1 ? "Previous project" : "Next project"}
              className="h-10 w-10 cursor-pointer rounded-full border border-[var(--line2)] bg-[var(--bg2)] text-[var(--text)] transition-colors hover:border-[var(--accent)] disabled:cursor-default disabled:opacity-35">
              {d === -1 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
