import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
const srv = spawn('npx', ['next', 'start', '-p', '3112'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 4000));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('http://localhost:3112' + (process.argv[2] ?? '/'), { waitUntil: 'networkidle' });
console.log(await p.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > 392 && !e.closest('.overflow-x-auto')).slice(0, 12).map((e) => e.tagName + '.' + String(e.className).slice(0, 60) + ' ' + Math.round(e.getBoundingClientRect().right))));
await b.close(); srv.kill();
