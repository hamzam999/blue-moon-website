import { MapPin, Train } from 'lucide-react';
import { addressLine, hotel } from '@/data/hotel';
import { MapEmbed } from './MapEmbed';
import { NearbyTabs } from './NearbyTabs';

export function LocationBlock() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      <div className="min-w-0">
        <address className="not-italic">
          <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-moon" aria-hidden="true" /><span>{hotel.name}<br />{addressLine}</span></p>
          <p className="mt-3 flex gap-3"><Train className="mt-1 h-5 w-5 shrink-0 text-moon" aria-hidden="true" /><span>{hotel.landmark}.</span></p>
        </address>
        <MapEmbed className="mt-6" />
      </div>
      <div className="min-w-0"><NearbyTabs /></div>
    </div>
  );
}
