# Research notes: redesign direction

## Current site audit (staybluemoon.com)
- WordPress with Elementor template. Mostly template leftovers: fake US-dollar menu, "Namaste Thakali Kitchen" heading, "John Doe, New York" testimonials, social links to bare domains, newsletter "not available".
- Every "Book Now" and many CTAs link to https://staybluemoon.com/home/ (not a booking flow). /book-now exists but has no real booking form content.
- Only 4 to 10 images per page, almost all with no alt text. Image filenames are WhatsApp exports (WhatsApp-Image-2024-06-14-...jpg), so they are likely compressed and mixed quality.
- Keyword-stuffed H2 on home ("Hotel in Gurgaon Hotels in Gurgaon Best Hotel in Gurgaon...").
- Strong content to keep: services list, two room types with feature lists, hospital and business-hub positioning, 24h front desk.
- Redundant pages: Dining and Restaurant duplicate each other. Merge into one.
- No address on home page, no map, no phone click-to-call above the fold, no schema for Hotel.

## Who the guests are (from listings and reviews)
1. Business travellers near Cyber City and Sector 45 (long stays, quiet, Wi-Fi, desk).
2. Medical visitors (Medanta, Artemis, Fortis) and families of patients (cheap, clean, 24h desk, food).
3. Families and leisure guests (Appu Ghar, Leisure Valley, Delhi day trips).
Price anchor is budget: Rs 1,250 to 2,200 per night. Design should feel calm and trustworthy, not luxury-resort. Minimal does not mean expensive-looking, it means clear.

## Design direction
- Mobile-first: most hotel research in India happens on phones, often on slow data. Target LCP under 2.5 s on 4G, JS under 150 KB on the home route, images AVIF/WebP with blur placeholders.
- Sticky bottom action bar on mobile: Call | WhatsApp | Check availability. This is the primary conversion path. Phone and WhatsApp matter more than a payment engine for a small Indian hotel.
- First viewport: hero photo, name, one-line promise, rating chip (4.5 Google, 259 reviews), primary CTA, secondary CTA.
- Trust signals in first viewport: Google rating, 24h front desk, free Wi-Fi.
- Sections order: Hero > Quick facts strip > Rooms (2 cards) > Why guests choose us (3 pillars from reviews) > Gallery > Dining > Location and nearby (with map) > Reviews > FAQ > Final CTA + footer.
- Visual style: minimal, generous white space, one deep-blue accent (nod to "Blue Moon") plus warm off-white; one serif display face for headlines, one clean sans for UI. Rounded 16 to 24px cards, soft shadows, no heavy gradients.
- Interactivity (tasteful, performance-safe): scroll-reveal with IntersectionObserver or Motion, parallax-light hero, swipeable room carousel with snap, gallery lightbox with swipe, animated rating bar, availability form with date-range picker, "which room fits me" mini selector (business / family / hospital stay), sticky section nav chips, nearby-places tabs with travel times, `prefers-reduced-motion` respected.
- Avoid: autoplay video with sound, heavy WebGL, full-page loaders, carousels that auto-advance, popups on load.
- Accessibility: WCAG AA contrast, 44px touch targets, visible focus, alt text for every photo, semantic landmarks.

## Booking approach (decision for v1)
No booking engine exists. Build "Check availability" form (dates, guests, room, name, phone) that:
1. validates,
2. opens WhatsApp with a prefilled message (wa.me/919971177938), and
3. also POSTs to a serverless endpoint that emails bluemoongurgaon@gmail.com.
Keep it behind one adapter so a real engine (e.g. Cloudbeds, eZee, Hotelogix) can replace it later. No payment handling in v1.

## SEO and local
- Targets: "hotel in Sector 45 Gurgaon", "budget hotel near HUDA City Centre", "hotel near Medanta Gurgaon", "hotel near Cyber City Gurgaon", "hotels for hospital stay Gurgaon".
- Add JSON-LD `Hotel` with `address`, `telephone`, `geo` (confirm), `checkinTime` 12:00, `checkoutTime` 11:00, `amenityFeature`, `aggregateRating` (4.5, 259, source Google), `priceRange` "Rs 1,800 - Rs 2,200", plus `HotelRoom` per room. Values must match visible page content (Google requires structured data to match what is shown).
- One H1 per page, unique titles and descriptions, canonical URLs, sitemap.xml, robots.txt, OG images, Hindi-friendly fonts for later `hi` locale.
- Keep NAP (name, address, phone) identical to the Google Business Profile.
- Landing sub-pages worth adding later: /hotel-near-medanta, /hotel-near-cyber-city, /long-stay.

## Sources
- Elementor, "How to create a hotel website": mobile-first is a must.
- Drift Travel, "Hotel website design trends for 2026": booking path visible on every scroll, sticky booking bar on mobile.
- PriceLabs, "Hotel direct booking websites: 12 best practices": credibility signals in the first viewport, 3 to 4 click booking.
- Google Hotels developer docs: structured data must match visible information.
- Hospitality Net / Lighthouse, "Hotel SEO for beginners": optimise Google Business Profile, consistent details.
