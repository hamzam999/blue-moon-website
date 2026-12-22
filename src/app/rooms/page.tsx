import { pageMeta } from '@/lib/seo';
import { rooms } from '@/data/rooms';
import { hotel } from '@/data/hotel';
import { PageHero } from '@/components/PageHero';
import { RoomDetailBody } from '@/components/RoomDetail';
import { Services } from '@/components/Services';
import { FinalCta } from '@/components/FinalCta';
import { Reveal } from '@/components/Reveal';

export const metadata = pageMeta({
  title: 'Rooms and rates: Executive and Deluxe rooms in Sector 45 Gurugram',
  description: 'Executive rooms from Rs 2,200 and Deluxe rooms from Rs 1,800 a night. A/C, free Wi-Fi, attached bathroom, daily housekeeping and 24-hour front desk.',
  path: '/rooms',
});

export default function RoomsPage() {
  return (
    <>
      <PageHero eyebrow="Rooms" title="Executive and Deluxe rooms" lead="Both include air conditioning, free Wi-Fi, a private bathroom and daily housekeeping. Rates are starting rates and vary by date." />
      <section aria-label="Room details" className="section">
        <div className="wrap grid gap-10">
          {rooms.map((r) => (
            <Reveal key={r.id}>
              <article id={r.id} className="card scroll-mt-32">
                <h2 className="px-5 pt-6 text-3xl md:px-7 md:text-4xl">{r.name}</h2>
                <RoomDetailBody room={r} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section aria-label="Services" className="section pt-0">
        <div className="wrap"><Services /></div>
      </section>
      <section aria-label="Hotel policies" className="section pt-0">
        <div className="wrap">
          <h2 className="text-3xl">Hotel policies</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            <li className="card p-5"><p className="font-semibold">Check-in and check-out</p><p className="text-muted">Check-in {hotel.checkInLabel}, check-out {hotel.checkOutLabel}. Front desk open {hotel.frontDesk}.</p></li>
            <li className="card p-5"><p className="font-semibold">Pets and smoking</p><p className="text-muted">Pets are not allowed. The property is smoke-free.</p></li>
            <li className="card p-5"><p className="font-semibold">ID at check-in</p><p className="text-muted">Please call {hotel.phoneDisplay} before arrival and we will tell you what to carry.</p></li>
            <li className="card p-5"><p className="font-semibold">Cancellation, children and extra beds</p><p className="text-muted">Terms vary by booking. Ask us on WhatsApp or by phone before you book.</p></li>
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
