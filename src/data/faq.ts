// Only answers backed by verified content. Policies we do not know yet say so and point to the phone.
import { hotel } from './hotel';

export const faq: { q: string; a: string }[] = [
  { q: 'What are the check-in and check-out times?', a: `Check-in is from ${hotel.checkInLabel} and check-out is by ${hotel.checkOutLabel}. The front desk is open ${hotel.frontDesk}.` },
  { q: 'Where is the hotel?', a: `We are at Plot No 1531 B, near St. Angel School, Block A, Greenwood City, Sector 45, Gurugram, Haryana 122003, near HUDA City Centre Metro Station.` },
  { q: 'Is Wi-Fi free?', a: 'Yes. High-speed Wi-Fi is complimentary for guests.' },
  { q: 'What does a room cost?', a: 'Deluxe rooms start at Rs 1,800 per night and Executive rooms at Rs 2,200 per night. Rates vary by date, so message us on WhatsApp for the exact price for your dates.' },
  { q: 'Is the hotel suitable for hospital visits?', a: 'We welcome medical visitors and their families. Medanta, Artemis and Fortis are all in Gurugram, and the front desk and room service run 24 hours. Call us for the travel time from your hospital.' },
  { q: 'Do you have parking?', a: 'Yes, secure parking is available for guests.' },
  { q: 'Do you have a restaurant?', a: 'Yes. Blue Moon Residency Hotel & Restaurant serves freshly cooked meals on site, and room service is available 24 hours. Call us for today’s menu.' },
  { q: 'What do I need to bring at check-in?', a: `ID requirements are confirmed at booking. Please call ${hotel.phoneDisplay} before you arrive and we will tell you what to carry.` },
  { q: 'What is the cancellation policy?', a: `Please ask us on WhatsApp or call ${hotel.phoneDisplay} for the cancellation terms before you book.` },
  { q: 'Are pets allowed?', a: 'No. The property is also smoke-free.' },
];
