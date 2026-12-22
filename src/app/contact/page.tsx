import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { addressLine, hotel, mapsLink, telHref, waLink } from '@/data/hotel';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { BookButton } from '@/components/BookButton';

export const metadata = pageMeta({
  title: 'Contact and WhatsApp',
  description: 'Call +91 99711 77938 or WhatsApp Blue Moon Residency in Sector 45, Gurugram for availability and rates. Front desk open 24 hours.',
  path: '/contact',
});

export default function ContactPage() {
  const row = 'flex min-h-12 items-center gap-3 py-1';
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to the front desk" lead="The desk is open 24 hours. WhatsApp is the fastest way to get availability and rates." />
      <section aria-label="Contact details" className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="card self-start p-6 md:p-8">
            <ul className="grid gap-1 text-lg">
              <li><a className={row} href={telHref}><Phone className="h-5 w-5 text-moon" aria-hidden="true" />{hotel.phoneDisplay}</a></li>
              <li><a className={row} href={waLink('Hello Blue Moon Residency, I would like to ask about a room.')} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5 text-moon" aria-hidden="true" />WhatsApp</a></li>
              <li><a className={`${row} break-all`} href={`mailto:${hotel.email}`}><Mail className="h-5 w-5 shrink-0 text-moon" aria-hidden="true" />{hotel.email}</a></li>
              <li className={row}><Clock className="h-5 w-5 text-moon" aria-hidden="true" />Front desk: {hotel.frontDesk}</li>
              <li className="flex gap-3 py-2"><MapPin className="mt-1 h-5 w-5 shrink-0 text-moon" aria-hidden="true" /><address className="not-italic">{hotel.name}<br />{addressLine}<br /><a className="inline-flex min-h-11 items-center font-semibold text-moon underline underline-offset-4" href={mapsLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></address></li>
            </ul>
            <div className="mt-6 border-t border-line pt-6"><BookButton className="btn btn-primary w-full">Check availability</BookButton></div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
