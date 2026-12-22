// Playwright screenshots at 390x844, 768x1024, 1440x900 + overflow/tap-target checks. Starts its own server.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';

const PORT = 3111;
const srv = spawn('npx', ['next', 'start', '-p', String(PORT)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 4000));
const base = `http://localhost:${PORT}`;
const sizes = [[390, 844, 'm'], [768, 1024, 't'], [1440, 900, 'd']];
const pages = (process.argv[2] ?? '/').split(',');
const browser = await chromium.launch();
try {
  for (const [w, h, tag] of sizes) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800 });
    for (const p of pages) {
      const page = await ctx.newPage();
      const errs = [];
      page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
      page.on('pageerror', (e) => errs.push(String(e)));
      await page.goto(base + p, { waitUntil: 'networkidle' });
      // trigger reveals
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(500);
      const info = await page.evaluate(() => {
        const sw = document.documentElement.scrollWidth, cw = document.documentElement.clientWidth;
        const small = [...document.querySelectorAll('a,button,input,select,textarea,summary')].filter((e) => {
          const r = e.getBoundingClientRect();
          const cs = getComputedStyle(e);
          return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && (r.height < 43.5 || r.width < 43.5) && !e.closest('[aria-hidden=true]') && !e.classList.contains('sr-only');
        }).map((e) => `${e.tagName}:${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30)}:${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`);
        return { overflow: sw > cw ? `${sw}>${cw}` : 'none', small };
      });
      const name = `screenshots/${tag}${p === '/' ? '-home' : p.replace(/\//g, '-')}`;
      await page.screenshot({ path: `${name}.png`, fullPage: true });
      console.log(tag, p, 'overflow', info.overflow, 'errors', errs.length ? errs.slice(0, 3) : 0, 'small', info.small.slice(0, 8));
      await page.close();
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  srv.kill();
}
