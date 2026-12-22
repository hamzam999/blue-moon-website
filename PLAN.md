# Plan

## Sitemap
`/` (hero, facts, rooms + room finder, why us, services, gallery, dining, location + nearby, reviews, FAQ, CTA) · `/rooms` · `/dining` · `/gallery` · `/location` · `/contact` · `/privacy` · `/terms` · 404 · `/api/enquiry` · `sitemap.xml` · `robots.txt` · `manifest`

## Components (src/components)
Layout: Header (shrinks, section chips on mobile), MobileBar (56 px Call | WhatsApp | Check availability), Footer (the one dark section), Sheet (native dialog: bottom sheet / modal).
Home: Hero + HeroMotion, FactsStrip, RoomsSection (room finder, snap carousel, room sheet), Pillars, Services, GalleryGrid (masonry + lightbox), DiningTeaser, LocationBlock (MapEmbed + NearbyTabs), Reviews + RatingBar, Faq, FinalCta.
Booking: BookingProvider, BookButton, BookingForm, ContactForm, `lib/bookingAdapter.ts`, `lib/enquiry.ts` (zod), `lib/rateLimit.ts`.

## Tokens (src/app/globals.css `@theme`)
paper #fbf8f3 · ink #15181f · muted #4a5060 · accent "moon" teal #0b7589 (logo teal #0e9bb5 darkened for AA; deep #085a6b, night #0a2f38, tint #e2f3f6) · sand #e9dcc0 / #f1e8d6 · line #e3dccf.
Display font Fraunces, UI font Inter (both self-hosted via next/font/local). Radius 20 px cards, 24 px sheets. Max width 1200 px.
