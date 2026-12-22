import { Star } from 'lucide-react';
import { preload } from 'react-dom';
import { img } from '@/data/images';
import Link from 'next/link';
import { hotel } from '@/data/hotel';
import { Photo } from './Photo';
import { BookButton } from './BookButton';
import { HeroMotion, HeroText } from './HeroMotion';

export function Hero() {
  const m = img('hero');
  preload('/images/hero-1080.avif', { as: 'image', imageSrcSet: m.widths.map((w) => `/images/hero-${w}.avif ${w}w`).join(', '), imageSizes: '100vw', type: 'image/avif', fetchPriority: 'high' });
  return (
    <section aria-labelledby="hero-h" className="on-photo relative isolate overflow-hidden bg-moon-night text-white">
      <HeroMotion>
        <Photo slot="hero" sizes="100vw" priority blur={false} className="h-full w-full object-cover" />
      </HeroMotion>
      <div className="absolute inset-0 -z-0 bg-gradient-to-t from-moon-night/90 via-moon-night/45 to-moon-night/20" aria-hidden="true" />
      <div className="wrap relative flex min-h-[calc(100svh-190px)] flex-col justify-end pb-12 pt-32 md:min-h-[min(88svh,780px)] md:pb-20">
        <HeroText>
          <a href="#reviews" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/95 px-4 text-sm font-semibold text-ink">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
            {hotel.rating.value} on Google <span className="font-normal text-muted">· {hotel.rating.count} reviews</span>
          </a>
          <h1 id="hero-h" className="mt-5 max-w-3xl text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-7xl">Comfort Meets Culinary Delight</h1>
          <p className="mt-5 max-w-xl text-lg text-white/90 md:text-xl">
            Clean rooms, free Wi-Fi and a 24-hour front desk in Sector 45, Gurugram, near HUDA City Centre Metro.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookButton className="btn btn-light" />
            <Link href="#rooms" className="btn btn-outline-light">See rooms and rates</Link>
          </div>
        </HeroText>
      </div>
    </section>
  );
}
