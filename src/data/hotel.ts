// Single source of truth for hotel facts. Change a phone number or time here, it updates everywhere.
export const hotel = {
  name: 'Blue Moon Residency Hotel & Restaurant',
  shortName: 'Blue Moon Residency',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://staybluemoon.com',
  phoneDisplay: '+91 99711 77938',
  phoneTel: '+919971177938',
  whatsappNumber: '919971177938',
  email: 'bluemoongurgaon@gmail.com',
  address: {
    street: 'Plot No 1531 B, near St. Angel School, Block A, Greenwood City, Sector 45',
    locality: 'Gurugram',
    region: 'Haryana',
    postalCode: '122003',
    country: 'IN',
    countryName: 'India',
  },
  checkIn: '12:00',
  checkOut: '11:00',
  checkInLabel: '12:00 PM',
  checkOutLabel: '11:00 AM',
  frontDesk: '24 hours',
  languages: ['English', 'Hindi'],
  landmark: 'Near HUDA City Centre Metro Station',
  rating: {
    value: 4.5,
    count: 259,
    source: 'Google',
    // share of reviews by star count
    split: [
      { stars: 5, pct: 83 },
      { stars: 4, pct: 6 },
      { stars: 3, pct: 3 },
      { stars: 2, pct: 2 },
      { stars: 1, pct: 6 },
    ],
  },
  priceRange: 'Rs 1,800 - Rs 2,200',
  // TODO(client): confirm exact coordinates, then fill this in. JSON-LD omits `geo` while it is null.
  geo: null as null | { latitude: number; longitude: number },
} as const;

export const fullAddress = `${hotel.name}, ${hotel.address.street}, ${hotel.address.locality}, ${hotel.address.region} ${hotel.address.postalCode}, India`;
export const addressLine = `${hotel.address.street}, ${hotel.address.locality}, ${hotel.address.region} ${hotel.address.postalCode}`;
export const mapsLink = `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;
export const telHref = `tel:${hotel.phoneTel}`;
export const waLink = (text?: string) =>
  `https://wa.me/${hotel.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const nav = [
  { href: '/rooms', label: 'Rooms' },
  { href: '/dining', label: 'Dining' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/location', label: 'Location' },
  { href: '/contact', label: 'Contact' },
] as const;

export const homeSections = [
  { id: 'rooms', label: 'Rooms' },
  { id: 'why', label: 'Why us' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'dining', label: 'Dining' },
  { id: 'location', label: 'Location' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
] as const;
