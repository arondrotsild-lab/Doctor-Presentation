import puppeteer from 'puppeteer';
import { writeFileSync, mkdirSync } from 'fs';
import { resolve } from 'path';

const BASE = 'http://localhost:25912/letnie-trevogi';
const OUT_DIR = resolve('.local/outputs');
const OUT_FILE = `${OUT_DIR}/Летние-тревоги.pdf`;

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

// Load /allslides — all slides rendered at 1920×1080 stacked vertically
await page.setViewport({ width: 1920, height: 1080 });
await page.goto(`${BASE}/allslides`, { waitUntil: 'networkidle0', timeout: 60000 });

// Wait for all images and fonts to settle
await new Promise(r => setTimeout(r, 2000));

const SLIDE_COUNT = 21;

const pdf = await page.pdf({
  width: '1920px',
  height: '1080px',
  printBackground: true,
  pageRanges: '',
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
  // Each 1080px block = one page
});

await browser.close();

writeFileSync(OUT_FILE, pdf);
console.log(`Saved: ${OUT_FILE} (${Math.round(pdf.length / 1024)} KB, ${SLIDE_COUNT} slides)`);
