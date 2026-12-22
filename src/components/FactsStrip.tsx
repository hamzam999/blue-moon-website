import { Clock, DoorClosed, DoorOpen, Wifi } from 'lucide-react';
import { hotel } from '@/data/hotel';

const facts = [
  { icon: Clock, label: '24-hour front desk', sub: 'Any hour, any day' },
  { icon: Wifi, label: 'Free Wi-Fi', sub: 'High-speed, in rooms' },
  { icon: DoorOpen, label: `Check-in ${hotel.checkInLabel}`, sub: 'Baggage storage available' },
  { icon: DoorClosed, label: `Check-out ${hotel.checkOutLabel}`, sub: 'Room service 24 hours' },
];

export function FactsStrip() {
  return (
    <section aria-label="Quick facts" className="border-b border-line bg-white">
      <ul className="wrap grid grid-cols-2 gap-x-4 gap-y-5 py-6 md:grid-cols-4 md:py-7">
        {facts.map(({ icon: Icon, label, sub }) => (
          <li key={label} className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-moon-tint text-moon"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <span className="leading-snug"><span className="block font-semibold">{label}</span><span className="text-sm text-muted">{sub}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
