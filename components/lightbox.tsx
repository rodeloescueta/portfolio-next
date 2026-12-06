"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Gallery({ items }: { items: { src: string; caption: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((it, i) => (
          <figure key={it.src} className="m-0">
            <button onClick={() => setOpen(i)} className="group block w-full cursor-zoom-in overflow-hidden rounded-[10px] border border-[var(--line2)] bg-[var(--bg2)]" aria-label={`Enlarge: ${it.caption}`}>
              <Image src={it.src} alt={it.caption} width={1600} height={1000} className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 768px) 520px, 100vw" />
            </button>
            <figcaption className="mono mt-2 text-[11.5px] text-[var(--dim)]">{it.caption}</figcaption>
          </figure>
        ))}
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={items[open].caption} onClick={() => setOpen(null)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out flex-col items-center justify-center gap-3 bg-black/85 p-6 backdrop-blur-sm">
          <Image src={items[open].src} alt={items[open].caption} width={1800} height={1100} className="h-auto max-h-[85vh] w-auto max-w-full rounded-lg" />
          <p className="mono text-[12px] text-white/70">{items[open].caption} · {open + 1}/{items.length} · Esc to close</p>
        </div>
      )}
    </>
  );
}
