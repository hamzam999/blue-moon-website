import { MessageCircle, Phone } from 'lucide-react';
import { hotel, telHref, waLink } from '@/data/hotel';
import { BookButton } from './BookButton';
import { Reveal } from './Reveal';

export function FinalCta() {
  return (
    <section aria-labelledby="cta-h" className="bg-sand-soft">
      <div className="wrap section text-center">
        <Reveal>
          <h2 id="cta-h" className="h-section mx-auto max-w-2xl">Planning a stay in Sector 45?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">Tell us your dates. We reply with availability and the exact rate, no booking fee and no card needed.</p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <BookButton />
            <a className="btn btn-ghost bg-white" href={waLink('Hello Blue Moon Residency, I would like to ask about a room.')} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp us</a>
            <a className="btn btn-ghost bg-white" href={telHref}><Phone className="h-5 w-5" aria-hidden="true" /> {hotel.phoneDisplay}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
