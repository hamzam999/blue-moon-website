import type { Metadata } from 'next';
import { addressLine, hotel } from '@/data/hotel';
import { faq } from '@/data/faq';
import { rooms } from '@/data/rooms';
import { schemaAmenities } from '@/data/services';

export const siteUrl = hotel.url.replace(/\/$/, '');
export const ogImage = '/og.png';

/** `home: true` uses the title as-is; otherwise the layout template appends " | Blue Moon Residency". */
export function pageMeta({ title, description, path, home = false }: { title: string; description: string; path: string; home?: boolean }): Metadata {
  const url = `${siteUrl}${path}`;
  const full = home ? title : `${title} | ${hotel.shortName}`;
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: { canonical: path || '/' },
    openGraph: { type: 'website', url, title: full, description, siteName: hotel.name, locale: 'en_IN', images: [{ url: ogImage, width: 1200, height: 630, alt: `${hotel.name}, Sector 45 Gurugram` }] },
    twitter: { card: 'summary_large_image', title: full, description, images: [ogImage] },
  };
}

const feature = (name: string) => ({ '@type': 'LocationFeatureSpecification', name, value: true });

export function hotelSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': `${siteUrl}/#hotel`,
    name: hotel.name,
    url: siteUrl,
    telephone: hotel.phoneTel,
    email: hotel.email,
    image: [`${siteUrl}/images/hero-1600.jpg`],
    address: {
      '@type': 'PostalAddress',
      streetAddress: hotel.address.street,
      addressLocality: hotel.address.locality,
      addressRegion: hotel.address.region,
      postalCode: hotel.address.postalCode,
      addressCountry: hotel.address.country,
    },
    // TODO(client): add `geo` once exact coordinates are confirmed (see hotel.geo in src/data/hotel.ts)
    ...(hotel.geo ? { geo: { '@type': 'GeoCoordinates', ...hotel.geo } } : {}),
    checkinTime: hotel.checkIn,
    checkoutTime: hotel.checkOut,
    priceRange: hotel.priceRange,
    amenityFeature: schemaAmenities.map(feature),
    aggregateRating: { '@type': 'AggregateRating', ratingValue: hotel.rating.value, reviewCount: hotel.rating.count, bestRating: 5 },
    containsPlace: rooms.map((r) => ({
      '@type': 'HotelRoom',
      name: r.name,
      description: r.description,
      image: `${siteUrl}/images/${r.images[0]}-1600.jpg`,
      bed: { '@type': 'BedDetails', numberOfBeds: 1, typeOfBed: r.id === 'executive' ? 'King' : 'Queen' },
      amenityFeature: r.features.map(feature),
    })),
  };
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export { addressLine };
