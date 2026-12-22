import { ExternalLink } from 'lucide-react';
import { mapsEmbed, mapsLink } from '@/data/hotel';

/** Lazy iframe from the address text (no hard-coded pin) plus an Open in Google Maps link. */
export function MapEmbed({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper-2">
        <iframe title="Map showing Blue Moon Residency, Sector 45, Gurugram" src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block aspect-[4/3] w-full md:aspect-[16/10]" />
      </div>
      <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-moon">
        Open in Google Maps <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
