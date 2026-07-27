import puppeteer from 'puppeteer';
import { writeFileSync, mkdirSync } from 'fs';
import { resolve } from 'path';

const BASE = 'http://localhost:25912/letnie-trevogi';
const TOTAL = 21;
const OUT_DIR = resolve('.local/outputs');
const OUT_FILE = `${OUT_DIR}/Летние-тревоги-гипергидроз-и-кольца-Венеры.pdf`;

mkdirSync(OUT_DIR, { recursive: true });

const browser = await puppeteer.launch({
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--font-render-hinting=none',
  ],
});

const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });

const buffers = [];

for (let i = 1; i <= TOTAL; i++) {
  process.stdout.write(`  slide ${i}/${TOTAL}...\r`);
  await page.goto(`${BASE}/slide${i}`, { waitUntil: 'networkidle0', timeout: 30000 });
  // Extra wait for fonts/images
  await new Promise(r => setTimeout(r, 800));

  const buf = await page.pdf({
    width: '1920px',
    height: '1080px',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  buffers.push(Buffer.from(buf));
}

await browser.close();

// Merge PDFs by concatenating (each page is already its own PDF page via Chrome)
// Chrome's pdf() returns a multi-page-capable PDF; since each call is 1 page,
// we use pdf-lib to merge them properly.
const { PDFDocument } = await import('pdf-lib');

const merged = await PDFDocument.create();
for (const buf of buffers) {
  const doc = await PDFDocument.load(buf);
  const [page] = await merged.copyPages(doc, [0]);
  merged.addPage(page);
}

const bytes = await merged.save();
writeFileSync(OUT_FILE, bytes);
console.log(`\nSaved: ${OUT_FILE} (${Math.round(bytes.length / 1024)} KB)`);
