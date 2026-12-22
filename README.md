# Blue Moon Residency Hotel & Restaurant: website

Next.js 16 (App Router, TypeScript), Tailwind CSS v4, `motion`, `lucide-react`, `zod`. No database.

## Run
```
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Edit content (all in `src/data/`)
| File | What |
|---|---|
| `hotel.ts` | name, phone, WhatsApp, email, address, check-in/out, Google rating, `geo` (null until confirmed), nav |
| `rooms.ts` | room names, `price` (one-line edit), features, image slots. Add `size` / `occupancy` strings and they appear automatically |
| `services.ts` | services list and the amenities used in JSON-LD |
| `nearby.ts` | nearby places; `minutes` only where known |
| `reviews.ts` | the 8 real Google reviews |
| `faq.ts` | FAQ (also feeds FAQPage JSON-LD) |
| `menu.json` | `{ "categories": [{ "name": "Starters", "items": [{ "name": "...", "price": 250, "description": "..." }] }] }`. Empty = "Menu coming soon" with a call button |

## Environment variables


- `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap, JSON-LD). Optional, create `.env.local` if needed.

## Deploy to shared WordPress / cPanel hosting (static, no Node needed)
The site is a static export, so any PHP/Apache host can serve it.
1. `npm install && npm run release` (or `bash scripts/release.sh https://your-domain.com` to set the domain). This builds the site and writes `release/bluemoon-site-<timestamp>.zip` (includes `.htaccess`), `release/unzip-on-server.sh` and `release/UPLOAD.txt`.
2. In cPanel open File Manager (or use FTP) and go to the folder the domain serves, usually `public_html`.
3. **Back up first.** If WordPress currently lives there, download or rename its files, or the new site will overwrite them. To keep WordPress, upload to a subdomain folder (for example `public_html/new`) and point the subdomain there instead. The site assumes it sits at the root of its domain, so do not put it in a subfolder URL like `/site/`.
4. Upload `bluemoon-site.zip`, extract it into that folder, and make sure `.htaccess` (hidden file) is present. Delete the zip.
5. Open the domain and test `/rooms/`, `/contact/` and a missing URL (should show the custom 404).
6. Set `NEXT_PUBLIC_SITE_URL` before building if the domain is not `https://staybluemoon.com`, so canonical URLs and the sitemap match.
**Replacing an existing WordPress site (LiteSpeed host):** the zip's `.htaccess` replaces WordPress's (the LiteSpeed Cache and `index.php` rewrite blocks). Deactivate the LiteSpeed Cache plugin first (or delete WordPress), otherwise the plugin may rewrite `.htaccess` again. Keep a copy of the old `.htaccess` and `wp-content/` until you are sure. The new `.htaccess` also 301-redirects the old `/restaurant`, `/attraction`, `/book-now` and `/privacy-policy` URLs.

Updating later: rebuild, upload the new `out/` contents and overwrite. `.htaccess` needs Apache (cPanel default); on Nginx or LiteSpeed-without-htaccess, ask the host to serve `404.html` for missing pages.

## Deploy to Vercel
Import the repo and deploy (static export, no server code or database: enquiries go out through WhatsApp only).

## Booking flow
`Check availability` (and the contact form) validate with zod and open WhatsApp (`wa.me/919971177938`) with a prefilled message the guest sends. There is no email notification and no API route. Everything sits behind `bookingAdapter` in `src/lib/bookingAdapter.ts`, so a real booking engine replaces one object. No card details are collected. Dates use native date inputs.

## Images
Source: only the hotel's MakeMyTrip gallery. `images/keep/` holds the 28 survivors, `images/_culled/` the 50 rejected (people/staff identifiable, other brand names in shot, dark, duplicates, distorted panoramas, corridors). `npm run images` rebuilds `public/images/<slot>-<640|1080|1600>.{avif,webp,jpg}` and blur placeholders into `src/data/images.generated.json`. Alt text is in `src/data/images.ts`.

| Slot | Source |
|---|---|
| hero | mmt-29 facade (day) |
| room-executive-1..3 | mmt-13, 12, 11 |
| room-deluxe-1..3 | mmt-15, 09, 10 |
| dining-1..2 | mmt-68 (thali), 53 (floor-seating lounge) |
| lobby-or-exterior-1..2 | mmt-44 (lobby), 28 (building at dusk) |
| amenity-1..3 | mmt-35 (washroom), 26 (TV and desk), 60 (balcony) |
| gallery-01..14 | extra gallery-only photos, see `scripts/build-images.mjs` |

Gaps: no parking photo (amenity-3 is the balcony instead). Which photos show Executive vs Deluxe rooms is a guess, MMT labels do not say. Several room photos show a bedspread runner that looks like another hotel brand's standard bedding; a few facade/lobby shots may show other operators' signs elsewhere. Replace with the hotel's own photos.

## Client TODO list
1. Menu (`menu.json`), restaurant hours, cuisine, veg/non-veg, alcohol policy.
2. Room sizes and occupancy per room type; confirm which photos are Executive vs Deluxe.
3. **Also on our Google listing, please confirm** (not shown on the site): pool, bar, buffet dinner, free breakfast, valet/free parking, airport shuttle, kitchen in some rooms, concierge, currency exchange, gift shop, business center and meeting rooms, kids' activities.
4. Real social handles (none are shown).
5. Exact map coordinates, then fill `hotel.geo` (adds `geo` to JSON-LD). A Google review says the Google Maps pin is wrong: fix the Business Profile pin. The site map embed uses the address text, not a pin.
6. Cancellation, ID, child/extra-bed and payment-at-hotel policies (site tells guests to ask).
7. Hospital, Cyber City and metro travel times in `nearby.ts` (none shown today).
8. A review mentions the entrance can waterlog in heavy monsoon rain. Client decision whether to add a "Good to know" note.
9. MakeMyTrip listing details (rating, room names, policies) were unreadable to automation.
10. Original photos, and confirm the MMT photos may be reused. Privacy and Terms are drafts marked for legal review.
11. Whether direct rates beat OTA rates (Google showed ~Rs 1,250 via Agoda vs Rs 1,800 here). No "best price" claim is made.

## Verification (December 2026, local production build)
- `next build`, `tsc --noEmit`, `eslint`: clean.
- Lighthouse mobile (home): Performance 97, Accessibility 100, Best Practices 100, SEO 100. LCP ~2.6 s (simulated slow 4G), CLS 0, TBT ~30 ms.
- Playwright at 390x844, 768x1024, 1440x900 on every route: no horizontal overflow, no console errors, tap targets >= 44 px. Tested: room finder, room sheet, booking validation/success, lightbox arrows.
- **Home JS is about 248 KB gzipped, over the 150 KB target.** An empty route (`/privacy`) is already ~219 KB because of the Next.js 16 + React 19 runtime (~190 KB); the home page adds ~29 KB, `motion` is ~37 KB of the total and zod loads only when the booking sheet opens. Meeting 150 KB would need dropping Next or React.
- Not verified: the live Google Maps iframe (sandbox had no internet), WhatsApp handoff on a real phone, real-device Safari/iOS behaviour of native date inputs and `<dialog>`.

## Logo
`public/bm-logo.png` is the original; `public/bm-logo-trim.png` is the cropped copy used in the header and footer. `npm run icons` regenerates the favicon, Apple icon, PWA icons and OG image from it.

## Video popup
`src/components/VideoPopup.tsx` (home only) opens once per browser session, 20 s after load or after scrolling past 50%, whichever is first. It never autoplays and waits if another sheet is open. The file is `public/video/christmas.mp4` (720p, 3.2 MB, compressed from `video/christmas-video.mp4`) with a poster frame. Remove `<VideoPopup />` from `src/app/page.tsx` after the season.

## Open items from the interface review
- **Video captions:** confirm whether `christmas.mp4` has speech. If yes, add a WebVTT file and set `CAPTIONS` in `VideoPopup.tsx` (WCAG 1.2.2).
- **Video content:** the footage shows a "Namaste Thakali Kitchen" sign. Confirm it is the real restaurant name, or replace the clip.
- **Nearby copy:** Fortis and Golf Course Road have only minimal notes; add real descriptions and travel times.
