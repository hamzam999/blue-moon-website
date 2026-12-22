import { z } from 'zod';

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s()-]/g, ''))
  .refine((v) => /^(\+?91)?[6-9]\d{9}$|^\+?\d{8,15}$/.test(v), 'Enter a valid phone number');

const base = {
  name: z.string().trim().min(2, 'Enter your name').max(80),
  phone,
  note: z.string().trim().max(500).optional().default(''),
};

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick a date');

export const bookingSchema = z
  .object({
    kind: z.literal('booking'),
    ...base,
    checkIn: isoDate,
    checkOut: isoDate,
    guests: z.coerce.number().int().min(1).max(10),
    room: z.enum(['Executive', 'Deluxe', 'No preference']),
  })
  .refine((d) => d.checkOut > d.checkIn, { path: ['checkOut'], message: 'Check-out must be after check-in' });

export const contactSchema = z.object({
  kind: z.literal('contact'),
  ...base,
  note: z.string().trim().min(3, 'Write a short message').max(1000),
});

export const enquirySchema = z.discriminatedUnion('kind', [bookingSchema, contactSchema]);
export type Enquiry = z.infer<typeof enquirySchema>;
export type BookingEnquiry = z.infer<typeof bookingSchema>;

export const toISODate = (d: Date) => {
  const z2 = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z2(d.getMonth() + 1)}-${z2(d.getDate())}`;
};

export const prettyDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

export const nightsBetween = (a: string, b: string) =>
  Math.round((new Date(`${b}T00:00:00`).getTime() - new Date(`${a}T00:00:00`).getTime()) / 86400000);

export function whatsappMessage(e: Enquiry): string {
  if (e.kind === 'contact') {
    return `Hello Blue Moon Residency, this is ${e.name} (${e.phone}).\n${e.note}`;
  }
  const n = nightsBetween(e.checkIn, e.checkOut);
  return [
    'Hello Blue Moon Residency, I would like to check availability.',
    `Check-in: ${prettyDate(e.checkIn)}`,
    `Check-out: ${prettyDate(e.checkOut)} (${n} night${n > 1 ? 's' : ''})`,
    `Guests: ${e.guests}`,
    `Room: ${e.room}`,
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    e.note ? `Note: ${e.note}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
