'use client';
import { MessageCircle, Phone, CalendarCheck } from 'lucide-react';
import { telHref, waLink } from '@/data/hotel';
import { useBooking } from './BookingProvider';

/** Sticky 56px bar, mobile only. Call | WhatsApp | Check availability. */
export function MobileBar() {
  const { open } = useBooking();
  const base = 'flex h-14 flex-col items-center justify-center gap-0.5 text-[0.8125rem] font-semibold leading-none';
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-[1fr_1fr_1.5fr] border-t border-line bg-white shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.18)] md:hidden" role="group" aria-label="Quick actions" style={{ paddingBottom: 'env(safe-area-inset-bottom)', boxSizing: 'content-box' }}>
      <a href={telHref} className={base}>
        <Phone className="h-5 w-5" aria-hidden="true" /> Call
      </a>
      <a href={waLink('Hello Blue Moon Residency, I would like to ask about a room.')} target="_blank" rel="noopener noreferrer" className={`${base} border-x border-line`}>
        <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
      </a>
      <button type="button" onClick={() => open()} aria-haspopup="dialog" className={`${base} bg-moon text-white`}>
        <CalendarCheck className="h-5 w-5" aria-hidden="true" /> Check availability
      </button>
    </div>
  );
}
