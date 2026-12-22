import { pageMeta } from '@/lib/seo';
import { hotel } from '@/data/hotel';
import { LegalPage } from '@/components/LegalPage';

export const metadata = pageMeta({ title: 'Terms of use', description: 'Terms for using the Blue Moon Residency website and making an enquiry.', path: '/terms' });

export default function Terms() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of use" updated="December 2026">
      <p>By using this website you agree to these terms.</p>
      <h2>Enquiries are not bookings</h2>
      <p>The availability form sends us a request. A room is booked only when {hotel.name} confirms it to you by phone, WhatsApp or email.</p>
      <h2>Rates</h2>
      <p>Rates shown are starting rates per night and vary by date. The rate we confirm to you applies.</p>
      <h2>Check-in and policies</h2>
      <p>Check-in is from {hotel.checkInLabel} and check-out is by {hotel.checkOutLabel}. ID, cancellation and other hotel policies are shared at the time of booking.</p>
      <h2>Content</h2>
      <p>Photos and text on this site belong to the hotel or are used with permission. Please do not copy them without asking.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a className="inline-flex min-h-11 items-center font-semibold text-moon underline" href={`mailto:${hotel.email}`}>{hotel.email}</a>.</p>
    </LegalPage>
  );
}
