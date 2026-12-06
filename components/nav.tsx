import Link from "next/link";
import ThemeToggle from "./theme-toggle";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#case-studies", label: "Case studies" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md">
      <nav className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="mono text-[13px] text-[var(--muted)] no-underline">
          <b className="font-medium text-[var(--text)]">rodelo</b>.dev
        </Link>
        <div className="hidden gap-7 text-sm sm:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[var(--muted)] no-underline transition-colors hover:text-[var(--text)]">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href="/CV.pdf" className="mono rounded-full border border-[var(--line2)] bg-[var(--bg2)] px-3 py-1.5 text-[12px] text-[var(--muted)] no-underline hover:text-[var(--text)]">
            CV.pdf
          </a>
          <ThemeToggle />
        </div>
      </nav>
      <div className="wrap flex justify-center gap-6 pb-2.5 text-[13px] sm:hidden">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="text-[var(--muted)] no-underline hover:text-[var(--text)]">{l.label}</Link>
        ))}
      </div>
    </header>
  );
}
