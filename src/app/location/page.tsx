import { pageMeta } from '@/lib/seo';
import { hotel, telHref } from '@/data/hotel';
import { PageHero } from '@/components/PageHero';
import { LocationBlock } from '@/components/LocationBlock';
import { FinalCta } from '@/components/FinalCta';

export const metadata = pageMeta({
  title: 'Location and nearby: Sector 45 Gurugram, near HUDA City Centre Metro',
  description: 'How to reach Blue Moon Residency in Sector 45, Gurugram, near HUDA City Centre Metro. Nearby hospitals, business hubs and family attractions with indicative taxi times.',
  path: '/location',
});

export default function LocationPage() {
  return (
    <>
      <PageHero eyebrow="Location" title="Find us in Sector 45, Gurugram" lead="Easy access to hospitals such as Medanta and Artemis, the Cyber City business district and family attractions." />
      <section aria-label="Location and nearby" className="section">
        <div className="wrap">
          <LocationBlock />
          <div className="card mt-12 p-6 md:p-8">
            <h2 className="text-3xl">How to reach us</h2>
            <ul className="mt-4 grid gap-2 text-lg">
              <li>By metro: {hotel.landmark}.</li>
              <li>By road: look for Block A, Greenwood City, near St. Angel School, Sector 45.</li>
              <li>Lost or arriving late? The front desk is open {hotel.frontDesk}. <a className="inline-flex min-h-11 items-center font-semibold text-moon underline underline-offset-4" href={telHref}>Call {hotel.phoneDisplay}</a> and we will guide you in.</li>
            </ul>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
