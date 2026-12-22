// Collect, download and quality-filter hotel photos from the 3 sources.
// Run on a machine with open internet:
//   npm i -D playwright sharp && npx playwright install chromium
//   node scripts/fetch-images.mjs
// Output: images/_raw (all downloads), images/keep (passed filters), images/manifest.json, images/contact-sheet.html
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const SOURCES = [
  { name: 'site', urls: ['https://staybluemoon.com/', 'https://staybluemoon.com/rooms/', 'https://staybluemoon.com/gallery/', 'https://staybluemoon.com/dining/', 'https://staybluemoon.com/restaurant/', 'https://staybluemoon.com/attraction/', 'https://staybluemoon.com/contact/'] },
  { name: 'google', urls: ['https://www.google.com/travel/hotels/s/1xZvDHSoDoqy2pj8A'], photosTab: true },
  { name: 'mmt', urls: ['https://www.makemytrip.com/hotels/blue_moon_residency_hotel_restaurant-details-gurgaon.html'] },
];
const MIN_W = 1000, MIN_H = 650, MIN_MP = 0.9, MIN_SHARP = 60, MIN_BYTES = 60_000;
const RAW = 'images/_raw', KEEP = 'images/keep';
const IMG_RE = /\.(jpe?g|png|webp|avif)(\?|$)/i;
const SKIP = /logo|icon|favicon|sprite|avatar|profile|flag|badge|emoji|placeholder|gravatar|maps\.gstatic|\/maps\/vt/i;

const upscale = (u) => {
  // Google photo CDN: ask for large original.
  if (/googleusercontent\.com|ggpht\.com/.test(u)) return u.replace(/=[swh]\d[^/]*$/, '') + '=s2048';
  // WordPress thumbnails -> original (strip -300x200 suffix).
  return u.replace(/-\d{2,4}x\d{2,4}(\.\w+)$/, '$1');
};

async function collect(page, src, url) {
  const found = new Set();
  page.on('response', (r) => {
    const u = r.url();
    if ((r.headers()['content-type'] || '').startsWith('image/') && !SKIP.test(u)) found.add(u);
  });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 1600); await page.waitForTimeout(500); }
  if (src.photosTab) {
    await page.getByRole('tab', { name: 'Photos' }).click().catch(() => {});
    await page.waitForTimeout(1500);
    for (let i = 0; i < 15; i++) { await page.keyboard.press('PageDown'); await page.waitForTimeout(350); }
  }
  const dom = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('img').forEach((i) => {
      out.push(i.currentSrc || i.src, i.dataset.src, i.dataset.lazySrc);
      (i.srcset || '').split(',').forEach((s) => out.push(s.trim().split(' ')[0]));
    });
    document.querySelectorAll('*').forEach((el) => {
      const m = getComputedStyle(el).backgroundImage.match(/url\("?([^")]+)"?\)/);
      if (m) out.push(m[1]);
    });
    return out.filter(Boolean);
  });
  dom.forEach((u) => found.add(new URL(u, url).href));
  return [...found].filter((u) => !u.startsWith('data:') && !SKIP.test(u) && (IMG_RE.test(u) || /googleusercontent|ggpht|mmtcdn/.test(u)));
}

async function sharpness(buf) {
  const { data, info } = await sharp(buf).resize(512).greyscale().raw().toBuffer({ resolveWithObject: true });
  let sum = 0, sq = 0, n = 0; const w = info.width, h = info.height;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    const l = 4 * data[i] - data[i - 1] - data[i + 1] - data[i - w] - data[i + w];
    sum += l; sq += l * l; n++;
  }
  return sq / n - (sum / n) ** 2; // variance of Laplacian
}
async function dhash(buf) {
  const d = await sharp(buf).resize(9, 8, { fit: 'fill' }).greyscale().raw().toBuffer();
  let bits = '';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += d[y * 9 + x] > d[y * 9 + x + 1] ? '1' : '0';
  return bits;
}
const ham = (a, b) => [...a].filter((c, i) => c !== b[i]).length;

await fs.mkdir(RAW, { recursive: true }); await fs.mkdir(KEEP, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-IN' });
const manifest = [], hashes = [];
for (const src of SOURCES) {
  for (const url of src.urls) {
    const page = await ctx.newPage();
    const urls = [...new Set((await collect(page, src, url)).map(upscale))];
    await page.close();
    console.log(src.name, url, urls.length, 'candidates');
    for (const u of urls) {
      try {
        const res = await ctx.request.get(u, { timeout: 30000 });
        if (!res.ok()) continue;
        const buf = await res.body();
        const id = crypto.createHash('sha1').update(u).digest('hex').slice(0, 10);
        const meta = await sharp(buf).metadata();
        const file = `${src.name}-${id}.${meta.format === 'jpeg' ? 'jpg' : meta.format}`;
        await fs.writeFile(path.join(RAW, file), buf);
        const [sh, hs] = [await sharpness(buf), await dhash(buf)];
        const reasons = [];
        if (meta.width < MIN_W || meta.height < MIN_H) reasons.push(`small ${meta.width}x${meta.height}`);
        if ((meta.width * meta.height) / 1e6 < MIN_MP) reasons.push('low-megapixels');
        if (buf.length < MIN_BYTES) reasons.push('tiny-file');
        if (sh < MIN_SHARP) reasons.push(`blurry(${sh.toFixed(0)})`);
        if (hashes.some((h) => ham(h, hs) <= 6)) reasons.push('duplicate');
        const ok = reasons.length === 0;
        if (ok) { hashes.push(hs); await fs.copyFile(path.join(RAW, file), path.join(KEEP, file)); }
        manifest.push({ file, source: src.name, page: url, url: u, w: meta.width, h: meta.height, bytes: buf.length, sharp: Math.round(sh), kept: ok, reasons });
      } catch (e) { /* skip unreadable */ }
    }
  }
}
await browser.close();
await fs.writeFile('images/manifest.json', JSON.stringify(manifest, null, 2));
const cards = manifest.map((m) => `<figure style="margin:8px;width:260px;font:12px sans-serif"><img src="${m.kept ? 'keep' : '_raw'}/${m.file}" style="width:100%;height:170px;object-fit:cover;outline:3px solid ${m.kept ? '#2a9d4b' : '#c33'}"><figcaption>${m.source} ${m.w}x${m.h}<br>${m.kept ? 'KEPT' : m.reasons.join(', ')}</figcaption></figure>`).join('');
await fs.writeFile('images/contact-sheet.html', `<body style="display:flex;flex-wrap:wrap">${cards}</body>`);
console.log(`kept ${manifest.filter((m) => m.kept).length} of ${manifest.length}. Open images/contact-sheet.html and delete weak ones by eye.`);
