import Link from 'next/link';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { addressLine, hotel, mapsLink, nav, telHref, waLink } from '@/data/hotel';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="on-dark bg-moon-night text-white/80">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <div className="flex items-center gap-3 text-white">
            <span className="shrink-0 rounded-2xl bg-white px-3 py-1.5"><Logo className="h-12 w-auto" /></span>
            <p className="font-display text-xl">{hotel.name}</p>
          </div>
          <address className="mt-5 flex max-w-sm gap-3 not-italic">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-sand" aria-hidden="true" />
            <span>
              {addressLine}.<br />
              <a className="mt-1 inline-block min-h-11 py-2 font-semibold text-white underline underline-offset-4" href={mapsLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            </span>
          </address>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-sand">Contact</h2>
          <ul className="mt-4 grid gap-1">
            <li><a className="flex min-h-11 items-center gap-3 hover:text-white" href={telHref}><Phone className="h-5 w-5 text-sand" aria-hidden="true" />{hotel.phoneDisplay}</a></li>
            <li><a className="flex min-h-11 items-center gap-3 hover:text-white" href={waLink()} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5 text-sand" aria-hidden="true" />WhatsApp</a></li>
            <li><a className="flex min-h-11 items-center gap-3 break-all hover:text-white" href={`mailto:${hotel.email}`}><Mail className="h-5 w-5 shrink-0 text-sand" aria-hidden="true" />{hotel.email}</a></li>
            <li className="flex min-h-11 items-center gap-3"><Clock className="h-5 w-5 text-sand" aria-hidden="true" />Front desk: {hotel.frontDesk}</li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-sand">Explore</h2>
          <ul className="mt-4 grid gap-1">
            {nav.map((n) => (
              <li key={n.href}><Link className="flex min-h-11 items-center hover:text-white" href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link className="flex min-h-11 items-center hover:text-white" href="/privacy">Privacy</Link></li>
            <li><Link className="flex min-h-11 items-center hover:text-white" href="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-5 text-sm text-white/65">© {new Date().getFullYear()} {hotel.name}. Check-in {hotel.checkInLabel}, check-out {hotel.checkOutLabel}.</p>
      </div>
    </footer>
  );
}
