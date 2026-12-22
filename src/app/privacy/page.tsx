import { pageMeta } from '@/lib/seo';
import { hotel } from '@/data/hotel';
import { LegalPage } from '@/components/LegalPage';

export const metadata = pageMeta({ title: 'Privacy policy', description: 'How Blue Moon Residency uses the details you share when you make an enquiry.', path: '/privacy' });

export default function Privacy() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy policy" updated="December 2026">
      <p>This policy explains what {hotel.name} does with the information you give us through this website.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you type into the availability or contact form: name, phone number, dates, number of guests, room choice and any note.</li>
        <li>Basic technical data your browser sends to our host when you load a page.</li>
      </ul>
      <p>We never ask for card or payment details on this website.</p>
      <h2>How we use it</h2>
      <p>We use your details only to reply to your enquiry, confirm availability and manage a booking you ask for. Your enquiry is sent to us as a WhatsApp message that you review and send yourself.</p>
      <h2>Sharing</h2>
      <p>We do not sell your details. WhatsApp and our hosting provider process them only so that the website and your message can work.</p>
      <h2>Your choices</h2>
      <p>To see, correct or delete what you sent us, email <a className="inline-flex min-h-11 items-center font-semibold text-moon underline" href={`mailto:${hotel.email}`}>{hotel.email}</a> or call {hotel.phoneDisplay}.</p>
    </LegalPage>
  );
}
