// Renders cv/cv.html to public/CV.pdf. Needs Playwright's Chromium available (npx playwright install chromium).
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file://" + path.join(dir, "cv.html"), { waitUntil: "networkidle" });
await page.pdf({ path: path.join(dir, "..", "public", "CV.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log("wrote public/CV.pdf");
