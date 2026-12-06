"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { stats } from "@/lib/content";

function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="panel my-14 grid grid-cols-2 md:grid-cols-4">
      {stats.map((s, i) => (
        <div key={s.k} className={`p-6 ${i % 2 === 0 ? "border-r" : "md:border-r"} ${i < 2 ? "border-b md:border-b-0" : ""} border-[var(--line)] last:border-r-0`}>
          <div className="text-[34px] font-bold tracking-tight tabular-nums"><Count to={s.n} suffix={s.suffix} /></div>
          <div className="mono mt-1 text-[11.5px] text-[var(--muted)]">{s.k}</div>
        </div>
      ))}
    </section>
  );
}
