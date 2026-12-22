import generated from './images.generated.json';

// Image slot map. Files live in public/images as <slot>-<width>.{avif,webp,jpg}.
// Regenerate with `npm run images` (slot -> source photo mapping is in scripts/build-images.mjs).
export type ImageMeta = {
  slot: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  blur: string;
};

const alts: Record<string, string> = {
  hero: 'Front of Blue Moon Residency, a three-storey building with balconies and a gated entrance, among green trees in daylight',
  'room-executive-1': 'Executive room with a large white bed, dark wardrobe, work desk with chair and bright windows',
  'room-executive-2': 'Executive room with a king-size bed, mirror, work desk and wardrobe',
  'room-executive-3': 'Executive room with a made bed, armchair, bedside table and wall art',
  'room-deluxe-1': 'Deluxe room with a queen bed, window with curtains, armchair and mini fridge',
  'room-deluxe-2': 'Deluxe room with a neatly made bed, kettle on the bedside table and a window with garden views',
  'room-deluxe-3': 'Deluxe room with a wooden headboard, bedside table, window and wardrobe',
  'dining-1': 'A thali of rotis and vegetable dishes on a patterned tray, with a floor-seating lounge in the background',
  'dining-2': 'Floor-seating lounge with low teal tables, round cushions and colourful prayer flags overhead',
  'lobby-or-exterior-1': 'Lobby seating area with leather sofas, wooden flooring and lantern lamps under a galleried atrium',
  'lobby-or-exterior-2': 'Blue Moon Residency building at dusk with lit windows and balconies',
  'amenity-1': 'Clean washroom with a wall-mounted basin, large mirror and a walk-in shower area',
  'amenity-2': 'Room with a wall-mounted flat-screen TV, work desk, mini fridge and a made bed',
  'amenity-3': 'Balcony with two teal chairs and a table overlooking green trees',
  'gallery-01': 'Bedroom with a large bed, armchair, window and wall-mounted air conditioner',
  'gallery-02': 'Bright room with a double bed, window with curtains and a wardrobe by the door',
  'gallery-03': 'Lounge area with maroon leather sofas, a glass coffee table and a wall-mounted TV',
  'gallery-04': 'Seating lounge with leather sofas and glowing lantern floor lamps',
  'gallery-05': 'Atrium lounge with red sofas, a staircase and railings on the upper floors',
  'gallery-06': 'Upper-floor walkway with steel railings looking over the central atrium',
  'gallery-07': 'Corridor landing with large indoor plants and brass planters beside steel railings',
  'gallery-08': 'Balcony with a small table and chairs, looking out over trees and nearby buildings',
  'gallery-09': 'Garden lawn with white tables and chairs set out under tall trees',
  'gallery-10': 'Hotel garden with set tables and chairs and a colourful tent, with the building behind the trees',
  'gallery-11': 'Banquet hall with round tables, blue cloths and white chair covers',
  'gallery-12': 'Meeting room with round tables, blue tablecloths and blue curtains',
  'gallery-13': 'Double-height suite lounge with leather sofas, a wall-mounted TV and a mezzanine above',
  'gallery-14': 'Room with a double bed, wall art, side tables and a seating chair by the window',
};

const meta = generated as Record<string, { width: number; height: number; widths: number[]; blur: string }>;

export const images: Record<string, ImageMeta> = Object.fromEntries(
  Object.entries(meta).map(([slot, m]) => [slot, { slot, alt: alts[slot] ?? '', ...m }]),
);

export const img = (slot: string): ImageMeta => {
  const m = images[slot];
  if (!m) throw new Error(`Unknown image slot: ${slot}`);
  return m;
};

export const galleryOrder = [
  'lobby-or-exterior-2', 'room-executive-1', 'lobby-or-exterior-1', 'room-deluxe-1', 'gallery-09', 'amenity-1',
  'room-executive-2', 'gallery-05', 'dining-1', 'room-deluxe-2', 'gallery-11', 'amenity-3', 'gallery-13', 'room-executive-3',
  'dining-2', 'gallery-12', 'room-deluxe-3', 'gallery-10', 'amenity-2', 'gallery-02', 'gallery-04', 'gallery-08', 'gallery-06', 'gallery-14',
];
