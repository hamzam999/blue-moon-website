import { Phone } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { hotel, telHref } from '@/data/hotel';
import { PageHero } from '@/components/PageHero';
import { Photo } from '@/components/Photo';
import { MenuBlock } from '@/components/DiningBlock';
import { FinalCta } from '@/components/FinalCta';

export const metadata = pageMeta({
  title: 'Restaurant and dining at Blue Moon Residency, Sector 45 Gurugram',
  description: 'Freshly cooked, home-style meals made with fresh, local ingredients, plus 24-hour room service at Blue Moon Residency Hotel & Restaurant in Sector 45, Gurugram.',
  path: '/dining',
});

export default function DiningPage() {
  return (
    <>
      <PageHero eyebrow="Dining" title="Restaurant and room service" lead="Stay with us and savor dishes crafted from fresh, local ingredients daily." />
      <section aria-label="About our kitchen" className="section">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-3 overflow-hidden rounded-[var(--radius-card)]"><Photo slot="dining-1" sizes="(min-width: 1024px) 340px, 60vw" className="aspect-[3/4] h-full w-full object-cover" /></div>
            <div className="col-span-2 mt-10 overflow-hidden rounded-[var(--radius-card)]"><Photo slot="dining-2" sizes="(min-width: 1024px) 240px, 40vw" className="aspect-[3/5] h-full w-full object-cover" /></div>
          </div>
          <div>
            <h2 className="h-section">Home-style meals, served hot</h2>
            <p className="mt-4 text-lg text-muted">Our restaurant serves freshly cooked, home-cooked meals. Room service is available 24 hours, so late arrivals and hospital visitors can still eat well.</p>
            <figure className="mt-6 border-l-2 border-moon pl-4">
              <blockquote className="italic">&ldquo;The food was tasty, fresh, and served hot. What impressed me the most was the hygiene and cleanliness.&rdquo;</blockquote>
              <figcaption className="mt-1 text-sm text-muted">Suraj B., via Google</figcaption>
            </figure>
            <a href={telHref} className="btn btn-ghost mt-6"><Phone className="h-5 w-5" aria-hidden="true" /> Ask the restaurant: {hotel.phoneDisplay}</a>
          </div>
        </div>
      </section>
      <section aria-label="Menu" className="section pt-0">
        <div className="wrap"><h2 className="mb-6 text-3xl">Menu</h2><MenuBlock /></div>
      </section>
      <FinalCta />
    </>
  );
}
