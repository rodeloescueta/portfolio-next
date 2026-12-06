import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import AgentConsole from "@/components/agent-console";
import CountUp from "@/components/count-up";
import Gallery from "@/components/lightbox";
import { loadCaseStudy, slugify } from "@/lib/case-study";
import { caseStudies } from "@/lib/content";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.title} case study`,
    description: c.oneLiner,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { title: `${c.title} · case study`, description: c.oneLiner, images: [{ url: c.image }] },
  };
}

const text = (n: React.ReactNode): string =>
  typeof n === "string" ? n : Array.isArray(n) ? n.map(text).join("") : n && typeof n === "object" && "props" in n ? text((n as { props: { children?: React.ReactNode } }).props.children) : "";

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  const { body, toc } = await loadCaseStudy(slug);
  const others = caseStudies.filter((x) => x.slug !== slug);

  return (
    <article className="wrap pt-12">
      <Link href="/#work" className="mono text-[12px] text-[var(--muted)] no-underline hover:text-[var(--text)]">← All work</Link>

      <header className="mt-6">
        <div className="flex flex-wrap gap-1.5">
          <span className="pill pill-live">{c.live}</span>
          <span className="pill">{c.company}</span>
        </div>
        <h1 className="mt-5 text-[clamp(40px,6vw,68px)] leading-[1.02] font-bold tracking-[-0.035em]">{c.title}</h1>
        <p className="mt-4 max-w-[760px] text-xl leading-relaxed text-[var(--muted)]">{c.oneLiner}</p>

        <dl className="panel mt-8 grid gap-px overflow-hidden bg-[var(--line)] p-0 sm:grid-cols-2 lg:grid-cols-4">
          {[["Role", c.role], ["Team", c.team], ["Timeline", c.timeline], ["Status", c.status]].map(([k, v]) => (
            <div key={k} className="bg-[var(--bg2)] p-5">
              <dt className="kicker text-[11px]">{k}</dt>
              <dd className="mt-2 text-[14px] leading-relaxed text-[var(--text)]">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-[var(--line2)] bg-[var(--line)] sm:grid-cols-3 lg:grid-cols-6">
          {c.stats.map((s) => (
            <div key={s.k} className="bg-[var(--bg2)] p-5">
              <div className="text-[28px] font-bold tracking-tight tabular-nums"><CountUp value={s.v} /></div>
              <div className="mono mt-1 text-[11px] text-[var(--muted)]">{s.k}</div>
            </div>
          ))}
        </div>
      </header>

      <div className="mt-6 grid gap-12 lg:grid-cols-[200px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24" aria-label="On this page">
            <div className="kicker mb-3 text-[11px]">On this page</div>
            <ul className="flex flex-col gap-2 border-l border-[var(--line2)]">
              {toc.map((t) => (
                <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-3 text-[13px] text-[var(--muted)] no-underline hover:border-[var(--accent)] hover:text-[var(--text)]">{t.title}</a></li>
              ))}
              {slug === "iris" && <li><a href="#try-it" className="-ml-px block border-l border-transparent pl-3 text-[13px] text-[var(--muted)] no-underline hover:border-[var(--accent)] hover:text-[var(--text)]">Try the scope check</a></li>}
              <li><a href="#screenshots" className="-ml-px block border-l border-transparent pl-3 text-[13px] text-[var(--muted)] no-underline hover:border-[var(--accent)] hover:text-[var(--text)]">Screenshots</a></li>
            </ul>
            <div className="kicker mt-8 mb-3 text-[11px]">Stack</div>
            <div className="flex flex-wrap gap-1">{c.stack.map((s) => <span key={s} className="mono text-[11px] text-[var(--dim)]">#{s}</span>)}</div>
          </nav>
        </aside>

        <div className="min-w-0 max-w-[760px]">
          <div className="prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ children }) => <h2 id={slugify(text(children))}>{children}</h2>,
                h3: ({ children }) => <h3 id={slugify(text(children))}>{children}</h3>,
              }}
            >
              {body}
            </ReactMarkdown>
          </div>

          {slug === "iris" && (
            <section id="try-it" className="mt-14 scroll-mt-24">
              <h2 className="mb-3 text-[26px] font-bold tracking-tight">Try the scope check</h2>
              <p className="text-[15px] leading-relaxed text-[var(--muted)]">A small interactive version of the agent pattern above, with made-up data. Pick an agent, ask a question, and watch the API allow or refuse it based on the scopes on that agent&apos;s key.</p>
              <AgentConsole stacked />
            </section>
          )}

          <section id="screenshots" className="mt-14 scroll-mt-24">
            <h2 className="mb-5 text-[26px] font-bold tracking-tight">Screenshots</h2>
            <p className="mb-6 text-[15px] text-[var(--muted)]">From development and test environments with made-up data, so some titles are test placeholders. Click to enlarge.</p>
            <Gallery items={c.gallery} />
          </section>
        </div>
      </div>

      <div className="mt-20 border-t border-[var(--line)] pt-8">
        <div className="kicker mb-4">Next case study</div>
        {others.map((o) => (
          <Link key={o.slug} href={`/work/${o.slug}`} className="group flex items-baseline justify-between gap-4 no-underline">
            <span className="text-2xl font-bold tracking-tight group-hover:text-[var(--accent)]">{o.title}</span>
            <span className="mono text-[12px] text-[var(--muted)]">{o.oneLiner.split(".")[0]} →</span>
          </Link>
        ))}
      </div>
    </article>
  );
}
