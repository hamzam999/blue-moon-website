'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { Star } from 'lucide-react';
import { hotel } from '@/data/hotel';

/** Google rating that counts up when scrolled into view. Reduced motion: shows final values immediately. */
export function RatingBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });
  const reduce = useReducedMotion();
  const [progress, setT] = useState(0);
  const t = reduce ? 1 : progress; // 0..1

  useEffect(() => {
    if (!inView) return;
    if (reduce) return;
    const c = animate(0, 1, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: setT });
    return () => c.stop();
  }, [inView, reduce]);

  const { value, count, split } = hotel.rating;
  return (
    <div ref={ref} className="card grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 md:p-8">
      <div className="text-center sm:text-left">
        <p className="font-display text-6xl leading-none tabular-nums" aria-hidden="true">{(value * t).toFixed(1)}</p>
        <p className="sr-only">{value} out of 5 on Google</p>
        <div className="mt-2 flex justify-center gap-0.5 sm:justify-start" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} className={`h-5 w-5 ${i < Math.round(value) ? 'fill-star text-star' : 'text-edge'}`} />)}
        </div>
        <p className="mt-1 text-sm text-muted"><span aria-hidden="true" className="tabular-nums">{Math.round(count * t)}</span><span className="sr-only">{count}</span> Google reviews</p>
      </div>
      <ul className="grid gap-2.5" aria-label="Share of reviews by star rating">
        {split.map((s) => (
          <li key={s.stars} className="grid grid-cols-[2.5rem_1fr_2.75rem] items-center gap-3 text-sm">
            <span className="font-semibold">{s.stars} star</span>
            <span className="h-2.5 overflow-hidden rounded-full bg-paper-2"><span className="block h-full rounded-full bg-moon" style={{ width: `${s.pct * t}%` }} /></span>
            <span className="text-right text-muted tabular-nums"><span aria-hidden="true">{Math.round(s.pct * t)}%</span><span className="sr-only">{s.pct}%</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
