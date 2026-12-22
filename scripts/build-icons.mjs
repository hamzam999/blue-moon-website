// Generates favicon set and the Open Graph image from public/bm-logo-trim.png (the hotel logo).
import sharp from 'sharp';

const logo = await sharp('public/bm-logo-trim.png').toBuffer();
const tile = async (size, radius) => {
  const inner = Math.round(size * 0.82);
  const l = await sharp(logo).resize({ width: inner, height: inner, fit: 'inside' }).toBuffer();
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#fff"/></svg>`);
  return sharp(bg).composite([{ input: l, gravity: 'centre' }]).png().toBuffer();
};
await sharp(await tile(512, 96)).toFile('src/app/icon.png');
await sharp(await tile(512, 96)).resize(192, 192).toFile('public/icon-192.png');
await sharp(await tile(512, 96)).toFile('public/icon-512.png');
await sharp(await tile(180, 0)).toFile('src/app/apple-icon.png');

const W = 1200, H = 630;
const chip = await sharp(logo).resize({ height: 150 }).toBuffer();
const chipMeta = await sharp(chip).metadata();
const chipBg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${chipMeta.width + 48}" height="${chipMeta.height + 32}"><rect width="100%" height="100%" rx="24" fill="#fff"/></svg>`);
const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.3" stop-color="#0e1838" stop-opacity="0"/><stop offset="1" stop-color="#0e1838" stop-opacity="0.92"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<text x="64" y="500" font-family="Georgia, serif" font-size="70" fill="#fff">Hotel &amp; Restaurant, Sector 45</text>
<text x="64" y="560" font-family="Arial, sans-serif" font-size="32" fill="#ffffffdd">Gurugram  |  Rooms from Rs 1,800  |  4.5 on Google</text>
</svg>`);
await sharp('public/images/hero-1600.jpg')
  .resize(W, H, { fit: 'cover' })
  .composite([{ input: overlay }, { input: chipBg, left: 56, top: 48 }, { input: chip, left: 80, top: 64 }])
  .png({ compressionLevel: 9 })
  .toFile('public/og.png');
console.log('icons + og done');
