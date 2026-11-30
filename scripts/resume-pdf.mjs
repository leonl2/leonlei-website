// Renders the /resume page to public/resume.pdf.
// Usage: npm run build && npm start, then in another shell:
//   node scripts/resume-pdf.mjs [base-url]   (default http://localhost:3000)
// Requires Playwright with Chromium available (npx playwright install chromium).
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.argv[2] ?? "http://localhost:3000";
const out = fileURLToPath(new URL("../public/resume.pdf", import.meta.url));

const browser = await chromium.launch();
// Letter width at 96 dpi, so the layout matches the printed page.
const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
await page.goto(`${base}/resume`, { waitUntil: "networkidle" });
await page.emulateMedia({ media: "print" });

const pages = await page.evaluate(() => {
  const el = document.querySelector("article");
  return el ? el.getBoundingClientRect().height / (11 * 96) : 0;
});
if (pages > 1) console.warn(`Warning: resume is ${pages.toFixed(2)} pages tall; it will spill onto a second page.`);

await page.pdf({ path: out, format: "Letter", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`Wrote ${out}`);
