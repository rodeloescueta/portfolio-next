import Image from "next/image";
import Link from "next/link";
import CountUp from "@/components/count-up";
import Hero from "@/components/hero";
import ProjectGrid, { type GridCard } from "@/components/project-grid";
import Reveal from "@/components/reveal";
import { alsoBuilt, caseStudies, featuredExtra, site } from "@/lib/content";

function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mb-8">
      <div className="kicker">{kicker}</div>
      <h2 className="mt-2 text-[clamp(28px,4vw,40px)] font-bold tracking-tight">{title}</h2>
      {sub && <p className="mt-2 max-w-[620px] text-[var(--muted)]">{sub}</p>}
    </div>
  );
}

const more: GridCard[] = [
  {
    key: "websites", title: featuredExtra.title, text: featuredExtra.summary, tags: [], wide: true,
    images: featuredExtra.slides.map((sl) => sl.src),
    links: featuredExtra.slides.map((sl) => ({ label: sl.label, href: sl.href })),
  },
  ...alsoBuilt.map((p) => ({ key: p.title, title: p.title, text: p.text, tags: p.tags.slice(0, 3), images: [p.image], href: p.href })),
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="wrap">
        <section id="projects" className="scroll-mt-20 pt-16">
          <SectionHead kicker="Projects" title="Things I've built" sub="Two production systems in depth, then the rest." />
          <div id="case-studies" className="grid scroll-mt-24 gap-4 md:grid-cols-2">
            {caseStudies.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.08}>
                <Link href={`/work/${c.slug}`} aria-label={`${c.title} case study`} className="panel group flex h-full flex-col gap-4 p-6 no-underline transition-colors hover:border-[var(--accent)]">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="pill pill-live">{c.live}</span>
                    {c.pills.map((p) => <span key={p} className="pill">{p}</span>)}
                  </div>
                  <div className="overflow-hidden rounded-lg border border-[var(--line)]">
                    <Image src={c.image} alt={`${c.title} screenshot`} width={1600} height={900} className="aspect-[16/9] h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 768px) 520px, 100vw" />
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">{c.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[var(--muted)]">{c.oneLiner}</p>
                  <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--line)]">
                    {c.stats.slice(0, 3).map((s) => (
                      <div key={s.k} className="bg-[var(--bg2)] p-3">
                        <div className="text-lg font-bold tabular-nums"><CountUp value={s.v} /></div>
                        <div className="mono text-[12px] text-[var(--muted)]">{s.k}</div>
                      </div>
                    ))}
                  </div>
                  <span className="mono mt-auto text-[12px] text-[var(--text)] group-hover:text-[var(--accent)]">Read the case study →</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <h3 className="kicker mt-14 mb-5">More projects</h3>
          <ProjectGrid cards={more} />
        </section>

        <section id="contact" className="mt-24 scroll-mt-20">
          <div className="panel relative overflow-hidden p-8 text-center sm:p-14">
            <div className="kicker">Contact</div>
            <h2 className="mx-auto mt-3 max-w-[640px] text-[clamp(28px,4vw,40px)] leading-tight font-bold tracking-tight">
              Have operations that need AI that actually works? <span className="text-[var(--accent)]">Let&apos;s talk.</span>
            </h2>
            <p className="mt-3 text-[var(--muted)]">{site.location}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${site.email}`} className="btn btn-primary">{site.email}</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn ↗</a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub ↗</a>
              <a href="/CV.pdf" className="btn btn-ghost">CV.pdf ↓</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
