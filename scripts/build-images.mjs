// Builds public/images/* (AVIF + WebP + JPEG at 640/1080/1600) and src/data/images.generated.json
// from images/keep. Slot map below is the single place to change which photo fills which slot.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = 'images/keep';
const OUT = 'public/images';
const WIDTHS = [640, 1080, 1600];

// slot -> source file (a photo fills one slot only)
export const SLOTS = {
  hero: 'mmt-29-facade.jpg',
  'room-executive-1': 'mmt-13-room.jpg',
  'room-executive-2': 'mmt-12-room.jpg',
  'room-executive-3': 'mmt-11-room.jpg',
  'room-deluxe-1': 'mmt-15-room.jpg',
  'room-deluxe-2': 'mmt-09-room.jpg',
  'room-deluxe-3': 'mmt-10-room.jpg',
  'dining-1': 'mmt-68-restaurant-dining.jpeg',
  'dining-2': 'mmt-53-common-area.jpeg',
  'lobby-or-exterior-1': 'mmt-44-common-area.jpg',
  'lobby-or-exterior-2': 'mmt-28-facade.jpg',
  'amenity-1': 'mmt-35-bathroom.jpg',
  'amenity-2': 'mmt-26-room.jpg',
  'amenity-3': 'mmt-60-views.jpg',
  // extra gallery-only photos
  'gallery-01': 'mmt-14-room.jpg',
  'gallery-02': 'mmt-18-room.jpg',
  'gallery-03': 'mmt-21-room.jpeg',
  'gallery-04': 'mmt-25-room.jpeg',
  'gallery-05': 'mmt-45-common-area.jpg',
  'gallery-06': 'mmt-47-common-area.jpg',
  'gallery-07': 'mmt-49-common-area.jpeg',
  'gallery-08': 'mmt-61-views.jpg',
  'gallery-09': 'mmt-64-garden.jpg',
  'gallery-10': 'mmt-65-garden.jpg',
  'gallery-11': 'mmt-67-banquet.jpg',
  'gallery-12': 'mmt-70-conference-room-and-business-center.jpg',
  'gallery-13': 'mmt-16-room.jpg',
  'gallery-14': 'mmt-02-room.jpg',
};

await fs.mkdir(OUT, { recursive: true });
const meta = {};
for (const [slot, file] of Object.entries(SLOTS)) {
  const input = sharp(path.join(SRC, file)).rotate();
  const { width: w0, height: h0 } = await input.metadata();
  const ws = WIDTHS.filter((w) => w <= w0);
  if (!ws.length || ws[ws.length - 1] < w0 && w0 < 1600) ws.push(w0);
  for (const w of ws) {
    const base = path.join(OUT, `${slot}-${w}`);
    const r = () => input.clone().resize({ width: w, withoutEnlargement: true });
    await r().avif({ quality: 55, effort: 4 }).toFile(`${base}.avif`);
    await r().webp({ quality: 74 }).toFile(`${base}.webp`);
    await r().jpeg({ quality: 78, mozjpeg: true }).toFile(`${base}.jpg`);
  }
  const blur = await input.clone().resize({ width: 24 }).jpeg({ quality: 50 }).toBuffer();
  meta[slot] = { src: file, width: w0, height: h0, widths: ws, blur: `data:image/jpeg;base64,${blur.toString('base64')}` };
  console.log(slot, file, w0, h0, ws.join('/'));
}
await fs.writeFile('src/data/images.generated.json', JSON.stringify(meta, null, 1));
