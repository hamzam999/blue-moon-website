import type { LucideIcon } from 'lucide-react';
import { BedDouble, BriefcaseBusiness, Car, Clock, Compass, ShieldCheck, Sparkles, Utensils, Wifi, Shirt, Luggage, ConciergeBell } from 'lucide-react';

export type Service = { id: string; label: string; detail: string; icon: LucideIcon };

// Verified on the current site (first 9) plus restaurant, laundry and baggage storage (Google listing).
export const services: Service[] = [
  { id: 'rooms', label: 'Comfortable accommodation', detail: 'Clean rooms with attached bathrooms.', icon: BedDouble },
  { id: 'desk', label: '24-hour front desk', detail: 'Someone at the desk, any hour.', icon: Clock },
  { id: 'wifi', label: 'Free high-speed Wi-Fi', detail: 'Complimentary in rooms.', icon: Wifi },
  { id: 'housekeeping', label: 'Daily housekeeping', detail: 'Fresh linen and towels.', icon: Sparkles },
  { id: 'room-service', label: 'Room service', detail: 'Available 24 hours.', icon: ConciergeBell },
  { id: 'parking', label: 'Secure parking', detail: 'For guests arriving by car.', icon: Car },
  { id: 'travel', label: 'Travel assistance', detail: 'Local transport and sightseeing help.', icon: Compass },
  { id: 'business', label: 'Business-friendly facilities', detail: 'Work desks and a quiet stay.', icon: BriefcaseBusiness },
  { id: 'security', label: '24/7 safety and security', detail: 'Surveillance on the property.', icon: ShieldCheck },
  { id: 'restaurant', label: 'Restaurant', detail: 'Freshly cooked meals on site.', icon: Utensils },
  { id: 'laundry', label: 'Laundry', detail: 'Full-service laundry.', icon: Shirt },
  { id: 'baggage', label: 'Baggage storage', detail: 'Leave bags before check-in or after check-out.', icon: Luggage },
];

// Verified amenities exposed in JSON-LD (every one is visible on the page via the list above).
export const schemaAmenities = [
  'Free Wi-Fi',
  '24-hour front desk',
  'Air conditioning',
  'Restaurant',
  'Room service',
  'Daily housekeeping',
  'Secure parking',
  'Laundry',
  'Baggage storage',
];
