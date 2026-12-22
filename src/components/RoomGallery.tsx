'use client';
import { useRef, useState } from 'react';
import { Photo } from './Photo';

/** Swipeable (scroll-snap) image strip with thumbnails. */
export function RoomGallery({ slots, sizes }: { slots: string[]; sizes: string }) {
  const rail = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (n: number) => {
    const el = rail.current;
    if (!el) return;
    el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
    setI(n);
  };
  return (
    <div>
      <div
        ref={rail}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-[var(--radius-card)]"
        onScroll={(e) => {
          const el = e.currentTarget;
          setI(Math.round(el.scrollLeft / el.clientWidth));
        }}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Room photos"
      >
        {slots.map((s, n) => (
          <div key={s} className="aspect-[4/3] w-full shrink-0 snap-center" aria-label={`Photo ${n + 1} of ${slots.length}`}>
            <Photo slot={s} sizes={sizes} className="h-full w-full object-cover" priority={false} />
          </div>
        ))}
      </div>
      {slots.length > 1 && (
        <div className="mt-3 flex gap-2">
          {slots.map((s, n) => (
            <button key={s} type="button" onClick={() => go(n)} aria-label={`Show photo ${n + 1}`} aria-current={i === n} className={`h-14 w-20 overflow-hidden rounded-lg border-2 ${i === n ? 'border-moon' : 'border-transparent opacity-70'}`}>
              <Photo slot={s} sizes="80px" alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
