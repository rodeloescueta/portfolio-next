import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative z-[1] mt-24 border-t border-[var(--line)]">
      <div className="wrap mono flex flex-col gap-2 py-8 text-[11.5px] text-[var(--dim)] sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Built with Next.js 16 · Philippines</span>
      </div>
    </footer>
  );
}
