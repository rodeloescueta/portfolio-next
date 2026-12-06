"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

// Ticks a stat like "30k+", "1,672" or "160k+" up from zero when it scrolls into view.
export default function CountUp({ value }: { value: string }) {
  const m = value.match(/^([^0-9]*)([\d,.]+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : 0;
  const decimals = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const [n, setN] = useState(reduce || !m ? target : 0);

  useEffect(() => {
    if (!m || !inView || reduce) return; // m is derived from value
    const c = animate(0, target, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, reduce, target, value]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!m) return <span ref={ref}>{value}</span>;
  const shown = n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <span ref={ref}>{m[1]}{shown}{m[3]}</span>;
}
