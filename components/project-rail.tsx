"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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

export default function ProjectRail({ cards }: { cards: RailCard[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const r = rail.current; if (!r) return;
    setEdge({ start: r.scrollLeft < 8, end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 });
  };
  useEffect(() => { update(); }, []);
  const go = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * (rail.current.clientWidth * 0.8), behavior: "smooth" });

  return (
    <div className="relative">
      <div ref={rail} onScroll={update} className="rail -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
        {cards.map((c) => {
          const body = (
            <>
              <div className="px-5 pt-5">
                <div className="flex items-center gap-2">
                  {c.badge && <span className="mono rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10.5px] font-medium text-black">{c.badge}</span>}
                  <span className="mono truncate text-[11.5px] text-[var(--muted)]">{c.kicker}</span>
                </div>
                <h3 className="mt-2 text-[24px] leading-tight font-bold tracking-tight text-[var(--text)]">{c.title}</h3>
              </div>
              {/* app peek: screenshot anchored to the bottom-right, cropped like a window behind the card */}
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
          const cls = "group relative flex flex-col aspect-[3/4] w-[78vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-[18px] border border-[var(--line2)] bg-[var(--bg2)] no-underline transition-colors hover:border-[var(--accent)] sm:w-[320px]";
          if (c.href && !c.external) return <Link key={c.key} href={c.href} className={cls}>{body}</Link>;
          if (c.href) return <a key={c.key} href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>;
          return <div key={c.key} className={cls}>{body}</div>;
        })}
      </div>
      <div className="mt-5 flex justify-end gap-2">
        {([-1, 1] as const).map((d) => (
          <button key={d} onClick={() => go(d)} disabled={d === -1 ? edge.start : edge.end}
            aria-label={d === -1 ? "Previous projects" : "Next projects"}
            className="h-10 w-10 cursor-pointer rounded-full border border-[var(--line2)] bg-[var(--bg2)] text-[var(--text)] transition-colors hover:border-[var(--accent)] disabled:cursor-default disabled:opacity-35">
            {d === -1 ? "←" : "→"}
          </button>
        ))}
      </div>
    </div>
  );
}
