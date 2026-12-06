"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type GridCard = {
  key: string;
  title: string;
  text: string;
  tags: string[];
  images: string[]; // more than one = slow crossfade
  href?: string;
  links?: { label: string; href: string }[];
  wide?: boolean;
};

function Cover({ images, alt, sizes }: { images: string[]; alt: string; sizes: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (images.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % images.length), 3200);
    return () => clearInterval(id);
  }, [images.length]);
  return (
    <>
      {images.map((src, n) => (
        <Image key={src} src={src} alt={n === i ? alt : ""} fill sizes={sizes}
          className="object-cover object-left-top transition-[opacity,transform] duration-700 group-hover:scale-[1.03]"
          style={{ opacity: n === i ? 1 : 0 }} />
      ))}
    </>
  );
}

const Tags = ({ tags }: { tags: string[] }) => (
  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
    {tags.map((t) => <span key={t} className="pill">{t}</span>)}
  </div>
);

// Plain grid: every project visible at once, no clicks needed to scan.
export default function ProjectGrid({ cards }: { cards: GridCard[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => {
        const shell = "panel group flex h-full overflow-hidden no-underline transition-colors hover:border-[var(--accent)]";
        if (c.wide) {
          return (
            <div key={c.key} className={`${shell} flex-col sm:col-span-2 lg:col-span-3 lg:flex-row`}>
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-[var(--line2)] bg-[var(--bg)] lg:aspect-auto lg:w-[56%] lg:border-r lg:border-b-0">
                <Cover images={c.images} alt={`${c.title} screenshot`} sizes="(min-width: 1024px) 620px, 100vw" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold tracking-tight">{c.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">{c.text}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {c.links?.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                      className="mono rounded-full border border-[var(--line2)] px-3 py-1 text-[12px] text-[var(--text)] no-underline hover:border-[var(--accent)]">{l.label} ↗</a>
                  ))}
                </div>
              </div>
            </div>
          );
        }
        const body = (
          <>
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--line2)] bg-[var(--bg)]">
              <Cover images={c.images} alt={`${c.title} screenshot`} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="flex items-baseline justify-between gap-3 text-[17px] font-bold tracking-tight">
                {c.title}
                {c.href && <span className="mono text-[12px] font-normal text-[var(--muted)] group-hover:text-[var(--accent)]" aria-hidden>↗</span>}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[var(--muted)]">{c.text}</p>
              <Tags tags={c.tags} />
            </div>
          </>
        );
        return c.href ? (
          <a key={c.key} href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.title} (opens in a new tab)`} className={`${shell} flex-col`}>{body}</a>
        ) : (
          <div key={c.key} className={`${shell} flex-col`}>{body}</div>
        );
      })}
    </div>
  );
}
