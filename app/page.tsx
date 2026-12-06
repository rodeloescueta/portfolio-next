import Image from "next/image";
import Link from "next/link";
import AgentConsole from "@/components/agent-console";
import Reveal from "@/components/reveal";
import Stats from "@/components/stats";
import { alsoBuilt, caseStudies, experience, featuredExtra, hero, site, skills } from "@/lib/content";

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-7">
      <div className="kicker">{kicker}</div>
      <h2 className="mt-2 text-[28px] font-bold tracking-tight">{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <div className="wrap">
      {/* hero */}
      <section className="pt-16 pb-4 sm:pt-20">
        <span className="mono inline-flex items-center gap-2 rounded-full border border-[var(--line2)] bg-[var(--bg2)] px-3 py-1.5 text-[12px] text-[var(--muted)]">
          <span className="dot" /> {hero.status}
        </span>
        <h1 className="mt-6 mb-5 max-w-[900px] text-[clamp(38px,5.6vw,66px)] leading-[1.04] font-bold tracking-[-0.035em]">
          {hero.headline[0]}<span className="text-[var(--accent)]">{hero.headline[1]}</span>{hero.headline[2]}
        </h1>
        <p className="max-w-[700px] text-lg leading-relaxed text-[var(--muted)]">
          {hero.lede.map((p, i) => (p.b ? <b key={i} className="font-medium text-[var(--text)]">{p.t}</b> : <span key={i}>{p.t}</span>))}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="#work" className="btn btn-primary">See the work</Link>
          <a href="/CV.pdf" className="btn btn-ghost">Download CV</a>
        </div>
        <AgentConsole />
      </section>

      <Stats />

      {/* work */}
      <section id="work" className="scroll-mt-24">
        <SectionHead kicker="Selected work" title="Case studies" />
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link href={`/work/${c.slug}`} className="panel group flex h-full flex-col gap-4 p-6 no-underline transition-colors hover:border-[var(--accent)]">
                <div className="flex flex-wrap gap-1.5">
                  <span className="pill pill-live">{c.live}</span>
                  {c.pills.map((p) => <span key={p} className="pill">{p}</span>)}
                </div>
                <div className="overflow-hidden rounded-lg border border-[var(--line)]">
                  <Image src={c.image} alt={`${c.title} screenshot`} width={1600} height={900} className="aspect-[16/9] h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 768px) 520px, 100vw" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight">{c.title}</h3>
                <p className="text-[15px] leading-relaxed text-[var(--muted)]">{c.summary}</p>
                <span className="mono mt-auto text-[12px] text-[var(--text)] group-hover:text-[var(--accent)]">Read the case study →</span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <a href={featuredExtra.href} target="_blank" rel="noopener noreferrer" className="panel group grid items-center gap-6 p-6 no-underline transition-colors hover:border-[var(--accent)] md:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-1.5">{featuredExtra.pills.map((p) => <span key={p} className="pill">{p}</span>)}</div>
              <h3 className="text-xl font-bold tracking-tight">{featuredExtra.title}</h3>
              <p className="text-[15px] leading-relaxed text-[var(--muted)]">{featuredExtra.summary}</p>
              <span className="mono text-[12px] text-[var(--text)] group-hover:text-[var(--accent)]">Visit limitless.inc ↗</span>
            </div>
            <div className="overflow-hidden rounded-lg border border-[var(--line)]">
              <Image src={featuredExtra.image} alt="limitless.inc homepage" width={1600} height={900} className="aspect-[16/9] h-auto w-full object-cover" sizes="(min-width: 768px) 560px, 100vw" />
            </div>
          </a>
        </Reveal>

        <div className="mt-12">
          <div className="kicker mb-4">Also built</div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {alsoBuilt.map((p, i) => {
              const body = (
                <>
                  <div className="overflow-hidden rounded-md border border-[var(--line)]">
                    <Image src={p.image} alt={`${p.title} screenshot`} width={800} height={450} className="aspect-[16/9] h-auto w-full object-cover object-top" sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" />
                  </div>
                  <h4 className="mt-1 font-semibold">{p.title}{p.href && <span className="mono ml-1 text-[11px] text-[var(--dim)]">↗</span>}</h4>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">{p.text}</p>
                  <div className="mt-auto flex flex-wrap gap-1">{p.tags.map((t) => <span key={t} className="mono text-[10.5px] text-[var(--dim)]">#{t}</span>)}</div>
                </>
              );
              const cls = "panel flex h-full flex-col gap-2 p-4 no-underline transition-colors hover:border-[var(--line2)]";
              return (
                <Reveal key={p.title} delay={(i % 3) * 0.05}>
                  {p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-[var(--accent)]`}>{body}</a> : <div className={cls}>{body}</div>}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* experience */}
      <section id="experience" className="mt-24 scroll-mt-24">
        <SectionHead kicker="Experience" title="Where I've worked" />
        <ol className="relative border-l border-[var(--line2)]">
          {experience.map((e, i) => (
            <li key={e.role + e.org} className="relative pb-9 pl-7 last:pb-0">
              <span className={`absolute top-1.5 -left-[5px] h-[9px] w-[9px] rounded-full border-2 ${i < 3 ? "border-[var(--accent)] bg-[var(--bg)]" : "border-[var(--line2)] bg-[var(--bg)]"}`} />
              <Reveal>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-semibold">{e.role}</h3>
                  <span className="mono text-[12px] text-[var(--dim)]">{e.date}</span>
                </div>
                <div className="mono text-[12.5px] text-[var(--accent)]">{e.org}</div>
                <p className="mt-2 max-w-[760px] text-[15px] leading-relaxed text-[var(--muted)]">{e.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* skills */}
      <section id="skills" className="mt-24 scroll-mt-24">
        <SectionHead kicker="Skills" title="What I work with" />
        <div className="panel divide-y divide-[var(--line)]">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-2 p-5 sm:grid-cols-[170px_1fr]">
              <div className="mono text-[12.5px] text-[var(--text)]">{s.group}</div>
              <div className="flex flex-wrap gap-1.5">{s.items.map((it) => <span key={it} className="pill">{it}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="mt-24 scroll-mt-24">
        <div className="panel relative overflow-hidden p-8 sm:p-12">
          <div className="kicker">Contact</div>
          <h2 className="mt-3 max-w-[640px] text-[clamp(28px,4vw,40px)] leading-tight font-bold tracking-tight">
            Have operations that need AI that actually works? <span className="text-[var(--accent)]">Let&apos;s talk.</span>
          </h2>
          <p className="mt-3 text-[var(--muted)]">{site.location}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-primary">{site.email}</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn ↗</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub ↗</a>
          </div>
        </div>
      </section>
    </div>
  );
}
