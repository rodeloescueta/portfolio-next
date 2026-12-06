import { readFile } from "node:fs/promises";
import path from "node:path";

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

export async function loadCaseStudy(slug: string) {
  const raw = await readFile(path.join(process.cwd(), "content/work", `${slug}.md`), "utf8");
  const body = raw.replace(/<!--[\s\S]*?-->/g, "").trim();
  const toc = [...body.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), title: m[1] }));
  return { body, toc };
}
