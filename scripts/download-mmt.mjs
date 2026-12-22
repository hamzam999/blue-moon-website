// Download the 78 MakeMyTrip gallery images listed in images/mmt-gallery.json.
// Node 18+, no dependencies:  node scripts/download-mmt.mjs
// Output: images/_raw/mmt/<file>  (URLs have no resize query, so these are the full-size originals)
import fs from 'node:fs/promises';
const list = JSON.parse(await fs.readFile('images/mmt-gallery.json', 'utf8'));
await fs.mkdir('images/_raw/mmt', { recursive: true });
let ok = 0, bad = [];
async function one(it) {
  for (let t = 0; t < 3; t++) {
    try {
      const r = await fetch(it.url, { headers: { 'user-agent': 'Mozilla/5.0', referer: 'https://www.makemytrip.com/' } });
      if (!r.ok) throw new Error(r.status);
      await fs.writeFile(`images/_raw/mmt/${it.file}`, Buffer.from(await r.arrayBuffer()));
      ok++; return;
    } catch (e) { if (t === 2) bad.push(`${it.file} ${e.message}`); }
  }
}
const q = [...list];
await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) await one(q.shift()); }));
console.log(`downloaded ${ok}/${list.length}`); if (bad.length) console.log('failed:\n' + bad.join('\n'));
