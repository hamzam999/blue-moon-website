# Prompt for Claude Code

Paste everything below the line into Claude Code, started inside the folder that contains this pack (`content/`, `images/`, `scripts/`).

---

You are building a brand-new website for **Blue Moon Residency Hotel & Restaurant**, a budget-to-midscale hotel in Sector 45, Gurugram, India. The old site (staybluemoon.com) is a WordPress template with placeholder content. Replace it completely. Build from scratch.

## Read first
1. `content/site-content.md`: single source of truth for copy, rooms, services, location, policies. Obey its VERIFIED / PLACEHOLDER / MISSING flags. Never invent facts (menu items, room sizes, offers, awards, guest counts, staff names, social handles).
2. `content/reviews.md`: real guest reviews for the testimonials section.
3. `content/research.md`: audit, audience, design direction, SEO plan, booking decision.
4. `images/README.md`: image status and rules.

## Step 0: get images
The ONLY allowed image source is the hotel's MakeMyTrip gallery: 78 photos listed in `images/mmt-gallery.json` (file name, MMT category, URL; categories: Room 28, Common Area 13, Facade 6, Views 6, Reception 5, Others 5, Bathroom 4, Garden 4, Conference Room and Business Center 4, Entrance 1, Banquet 1, Restaurant/Dining 1). Do not use `scripts/fetch-images.mjs` and do not use any other photo source. If `images/_raw/mmt/` is empty, run `node scripts/download-mmt.mjs`. Then look at every photo yourself and cull anything dark, blurry, cluttered, low resolution, watermarked, showing identifiable guests, or duplicating another. MMT category labels are unreliable (a "Room" photo may be a corridor, and "Deluxe Double Room (Hourly) 1292 sq.ft" metadata is wrong, so never copy room sizes from it); judge by what you see. Copy survivors to `images/keep/`, then sort them into slots below and write `public/images/` with optimized AVIF + WebP + JPEG fallbacks at 640/1080/1600 widths, plus a 24px blur placeholder per image. Write `src/data/images.ts` with alt text you write by looking at each photo. If fewer than 8 good photos exist, ship anyway using clean neutral placeholders (solid tone with subtle gradient and the label "Photo coming soon") in the missing slots, and list the gaps in `README.md`. Never use stock photos of other hotels. Never use the hotel logo as a photo.

Image slots (rename keepers to these): `hero` (best exterior or lobby or room, landscape), `room-executive-1..3`, `room-deluxe-1..3`, `dining-1..2`, `lobby-or-exterior-1..2`, `amenity-1..3` (washroom, TV, desk, parking). A photo may fill only one slot.

## Stack
- Next.js (App Router, TypeScript), Tailwind CSS v4, `motion` for animation, `next/image`, `next/font` (one serif display face such as Fraunces or Playfair for headings, one sans such as Inter or Plus Jakarta Sans for UI), `lucide-react` icons. Static export friendly; no database.
- Content lives in typed files under `src/data/` (`hotel.ts`, `rooms.ts`, `services.ts`, `nearby.ts`, `reviews.ts`, `faq.ts`, `menu.json`). Pages read from these. Changing a price or phone number must be a one-line edit.
- No heavy libraries. Home route JS under 150 KB gzipped. No WebGL. No autoplay audio or video.

## Design brief
Modern, minimal, calm, trustworthy, **mobile-first** (design at 390 px, then scale up to 768 / 1024 / 1440). Budget-friendly hotel, so clear and warm, not luxury-resort.
- Palette: warm off-white background, near-black text, one deep moon-blue accent (about #1F3A8A to #23408E range, pick and tune for AA contrast), one soft sand or champagne secondary. Dark section allowed once (footer or final CTA).
- Type: large serif headlines, generous line height, 16 px minimum body on mobile.
- Shape: 16 to 24 px radius cards, hairline borders, soft shadows. Lots of white space. Max content width 1200 px.
- Motion and interactivity (all respect `prefers-reduced-motion`):
  - Hero: slow image scale or light parallax on scroll, headline fade-up.
  - Section reveal on scroll (IntersectionObserver or `motion` `whileInView`), once only.
  - Room cards: swipeable snap carousel on mobile, side-by-side on desktop; tapping opens a room detail sheet (bottom sheet on mobile, modal on desktop) with image gallery and full feature list.
  - Gallery: masonry grid with lightbox, swipe, keyboard arrows, focus trap.
  - "Find your room" mini selector: 3 chips (Business trip / Family stay / Hospital visit). Selecting one highlights the recommended room and shows 2 to 3 relevant points drawn only from verified content.
  - Animated Google rating bar (4.5, 259 reviews, 5-star 83%) counting up on view.
  - Nearby places: tabs (Hospitals / Business / Sightseeing / Family fun), each item with name, one line, and "approx. N min by taxi" where known. Do not show a distance that is not in `site-content.md`.
  - Sticky top bar that shrinks on scroll; section chips nav on mobile.
- **Sticky bottom action bar on mobile** (always visible, 56 px): `Call` | `WhatsApp` | `Check availability`. Hidden on desktop, replaced by a sticky header CTA.
- Touch targets at least 44 px. Visible focus rings. WCAG AA contrast. Semantic landmarks. Every image has alt text.

## Information architecture
Single-page home with anchor sections, plus real routes for SEO.
- `/` Home: Hero (H1 from content, rating chip, 2 CTAs) > Quick facts strip (24h desk, free Wi-Fi, check-in 12:00, check-out 11:00) > Rooms (Executive, Deluxe, with prices as "from Rs X / night") > Why guests choose us (3 pillars drawn from reviews: Clean and comfortable, Friendly 24h service, Quiet and good value) > Gallery > Dining teaser > Location and nearby with map > Reviews > FAQ > Final CTA > Footer.
- `/rooms` full room details. `/dining` (merge old Dining + Restaurant). `/gallery`. `/location` (how to reach, nearby, map). `/contact` (form, phone, WhatsApp, email, address, hours "24 hours"). `/privacy`, `/terms` (plain, marked for client legal review). `404`.
- Dining: if `menu.json` has no items, show "Menu coming soon" with a call button. Do not show the old template menu or dollar prices.
- Prices in rupees: Executive Rs 2,200, Deluxe Rs 1,800, labeled "starting rate, varies by date".

## Booking / enquiry (v1, no payments)
`Check availability` opens a bottom sheet / modal with: check-in and check-out (range picker, no past dates, min 1 night), guests, room (Executive / Deluxe / No preference), name, phone, optional note. Submit does both: (1) opens `https://wa.me/919971177938?text=` with a prefilled, URL-encoded summary, and (2) POSTs to `/api/enquiry`, which emails bluemoongurgaon@gmail.com (provider via env var, e.g. Resend; if no key, log and return ok). Validate client and server (zod). Add honeypot field and basic rate limit. Wrap the whole flow in one `bookingAdapter` so a real booking engine can replace it later. Show a clear success state. Never collect card details.

## SEO and technical
- Per-page `<title>` and meta description, canonical, Open Graph and Twitter images, `sitemap.xml`, `robots.txt`, `manifest`, favicon from a simple generated moon mark (original, not the old logo).
- JSON-LD on home: `Hotel` with name, url, telephone, email, address (PostalAddress: Plot No 1531 B, near St. Angel School, Block A, Greenwood City, Sector 45, Gurugram, Haryana 122003, IN), `checkinTime` 12:00, `checkoutTime` 11:00, `priceRange` "Rs 1,800 - Rs 2,200", `amenityFeature` (verified items only), `aggregateRating` 4.5 / 259 (Google), plus `HotelRoom` for each room, `FAQPage` for the FAQ. Omit `geo` until coordinates are confirmed (leave a TODO and a typed constant). Every structured-data value must match visible page text.
- Natural keyword use only: Sector 45 Gurugram, near HUDA City Centre metro, near Medanta, near Cyber City, hospital stay, business stay. No keyword stuffing.
- Lighthouse targets on mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100. LCP image preloaded; fonts `display: swap`; no layout shift (set image dimensions).
- Map: use a lightweight static map image or a lazy-loaded iframe with a "Open in Google Maps" link (`https://maps.google.com/?q=` with the full address). Do not hard-code a pin you cannot confirm.

## Honesty rules (hard)
- Do NOT use: "Top rated by 10000+ clients", "John Doe" testimonials, the dollar menu, "Namaste Thakali Kitchen", fake offers or "save 20%" claims, staff names, or social links to bare domains.
- Pool, bar, buffet dinner, free breakfast appear on Google but not on the old site. Put them in an "Also on our Google listing, please confirm" TODO list in `README.md`, not on the live pages.
- Use only the 8 real reviews in `content/reviews.md`, with first name + initial and "via Google".
- Mention the monsoon-waterlogging and wrong-map-pin issues only in `README.md` as client TODOs, not on the site.

## Process
1. Plan first: write a short `PLAN.md` (sitemap, component list, token list). Then build.
2. Scaffold, build tokens and layout, then sections in order, then pages, then API route, then SEO.
3. Test at 390x844, 768x1024, 1440x900 using Playwright screenshots. Look at them. Fix overflow, tap targets, spacing, contrast.
4. Run `next build`, `tsc --noEmit`, lint, and a Lighthouse mobile run. Fix what fails.
5. Write `README.md`: how to edit content, env vars, deploy to Vercel, image slot map, and the **Client TODO list** (menu, room sizes and occupancy, confirm pool/bar/breakfast, real social handles, map coordinates, cancellation and ID policies, MakeMyTrip listing details, original photos).
6. Finish with a summary of what is done, what is placeholder, and what you could not verify.
