'use client';
import { useState } from 'react';
import { Star } from 'lucide-react';
import { reviews } from '@/data/reviews';
import { SectionHead } from './SectionHead';
import { RatingBar } from './RatingBar';
import { Reveal } from './Reveal';

function ReviewCard({ r }: { r: (typeof reviews)[number] }) {
  const [full, setFull] = useState(false);
  const long = r.quote.length > 150;
  return (
    <figure className="card flex h-full w-[84%] shrink-0 snap-center flex-col p-5 md:w-auto">
      <div className="flex gap-0.5" role="img" aria-label={`${r.stars} out of 5 stars`}>
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} className={`h-4 w-4 ${i < r.stars ? 'fill-star text-star' : 'text-edge'}`} aria-hidden="true" />)}
      </div>
      <blockquote className={`mt-3 flex-1 ${!full && long ? 'line-clamp-4' : ''}`}>&ldquo;{r.quote}&rdquo;</blockquote>
      {long && (
        <button type="button" className="mt-2 min-h-11 self-start text-sm font-semibold text-moon underline underline-offset-4" aria-expanded={full} onClick={() => setFull((v) => !v)}>
          {full ? 'Show less' : 'Read full review'}
        </button>
      )}
      <figcaption className="mt-3 border-t border-line pt-3 text-sm"><span className="font-semibold">{r.name}</span> <span className="text-muted">· {r.stars} / 5 · {r.trip} · via Google</span></figcaption>
    </figure>
  );
}

export function Reviews() {
  return (
    <section id="reviews" aria-label="Guest reviews" className="section bg-white">
      <div className="wrap">
        <Reveal><SectionHead eyebrow="Reviews" title="Rated 4.5 by guests on Google" /></Reveal>
        <div className="mt-8"><RatingBar /></div>
        <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {reviews.map((r) => <ReviewCard key={r.name} r={r} />)}
        </div>
        <p className="mt-4 text-sm text-muted">Reviews are quoted from Google, trimmed for length.</p>
      </div>
    </section>
  );
}
