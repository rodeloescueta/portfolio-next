import Link from "next/link";
import { caseStudies } from "@/lib/content";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70vh] flex-col justify-center pt-24 pb-16">
      <div className="mono text-[13px] text-[var(--deny)]">404 · scope check failed</div>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">This page isn&apos;t in my scopes.</h1>
      <p className="mt-3 text-[var(--muted)]">Try one of these instead:</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Back home</Link>
        {caseStudies.map((c) => (
          <Link key={c.slug} href={`/work/${c.slug}`} className="btn btn-ghost">{c.title} case study →</Link>
        ))}
      </div>
    </div>
  );
}
