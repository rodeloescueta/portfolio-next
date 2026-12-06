import { site } from "@/lib/content";

const links = [
  { href: `mailto:${site.email}`, label: "Email" },
  { href: site.linkedin, label: "LinkedIn", ext: true },
  { href: site.github, label: "GitHub", ext: true },
  { href: "/CV.pdf", label: "CV" },
];

export default function Footer() {
  return (
    <footer className="relative z-[1] mt-24 border-t border-[var(--line)]">
      <div className="wrap mono flex items-center justify-between gap-4 py-8 text-[12px] text-[var(--dim)]">
        <span><b className="font-medium text-[var(--text)]">rodelo</b>.dev</span>
        <nav aria-label="Elsewhere" className="flex gap-5">
          {links.map((l) => (
            <a key={l.label} href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="no-underline hover:text-[var(--text)]">{l.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
