// Everything the UI knows about "sending an enquiry" lives behind this adapter.
// v1 is WhatsApp only: the enquiry is opened as a prefilled WhatsApp message to the hotel.
// To plug in a real booking engine (Cloudbeds, eZee, Hotelogix...), implement BookingAdapter and
// change `bookingAdapter` at the bottom. No component needs to change. No payments are handled in v1.
import { waLink } from '@/data/hotel';
import { whatsappMessage, type Enquiry } from './enquiry';

export type SubmitResult = { ok: boolean; whatsappUrl: string };

export interface BookingAdapter {
  /** Call directly from a user gesture (click/submit) so the browser does not block the WhatsApp tab. */
  submit(enquiry: Enquiry): Promise<SubmitResult>;
}

const whatsappAdapter: BookingAdapter = {
  async submit(enquiry) {
    const whatsappUrl = waLink(whatsappMessage(enquiry));
    if (typeof window !== 'undefined') window.open(whatsappUrl, '_blank', 'noopener');
    return { ok: true, whatsappUrl };
  },
};

export const bookingAdapter: BookingAdapter = whatsappAdapter;
