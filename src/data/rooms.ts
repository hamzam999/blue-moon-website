// Prices are starting rates from the current website. Edit `price` to change everywhere.
// Room size and max occupancy are not known: add `size` / `occupancy` when the client confirms and
// the UI will render them (see RoomSheet).
export type Room = {
  id: 'executive' | 'deluxe';
  name: string;
  price: number;
  tagline: string;
  description: string;
  bed: string;
  features: string[];
  images: string[]; // image slot keys, see images.ts
  size?: string;
  occupancy?: string;
};

export const rooms: Room[] = [
  {
    id: 'executive',
    name: 'Executive Room',
    price: 2200,
    tagline: 'Extra space, a work desk and a king-size bed.',
    description:
      'Premium comfort with extra space, convenience and a superior stay. Elegant interiors, a comfortable large bed, A/C, high-speed Wi-Fi and modern amenities make it a relaxing place to work and rest.',
    bed: 'King-size bed',
    features: [
      'Spacious and elegant room',
      'King-size bed',
      'Air conditioning',
      'Complimentary high-speed Wi-Fi',
      'Flat-screen smart TV',
      'Private attached bathroom',
      'Premium toiletries',
      'Daily housekeeping',
      '24-hour room service',
      'Work desk and seating area',
      'Fresh linen and towels',
      '24-hour front desk assistance',
    ],
    images: ['room-executive-1', 'room-executive-2', 'room-executive-3'],
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    price: 1800,
    tagline: 'A snug retreat with a queen bed, soft linens and calming decor.',
    description:
      'Thoughtfully designed, with modern interiors, comfortable bedding and the essential amenities. A good fit for business and leisure stays: air conditioning, complimentary Wi-Fi, a flat-screen TV and a clean washroom.',
    bed: 'Queen bed',
    features: [
      'Comfortable large bed (queen)',
      'Air conditioning',
      'Free Wi-Fi',
      'Flat-screen TV',
      'Attached private bathroom',
      'Daily housekeeping',
      '24-hour front desk',
      'Room service available',
      'Complimentary toiletries',
      'Fresh linen and towels',
    ],
    images: ['room-deluxe-1', 'room-deluxe-2', 'room-deluxe-3'],
  },
];

export const priceNote = 'Starting rate, varies by date.';
export const formatRs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;
