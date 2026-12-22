import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Photo } from './Photo';
import { SectionHead } from './SectionHead';
import { Reveal } from './Reveal';
import { MenuBlock } from './DiningBlock';

export function DiningTeaser() {
  return (
    <section id="dining" aria-label="Dining" className="section bg-sand-soft/70">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="grid grid-cols-5 gap-3">
          <div className="col-span-3 overflow-hidden rounded-[var(--radius-card)]"><Photo slot="dining-1" sizes="(min-width: 1024px) 340px, 60vw" className="aspect-[3/4] h-full w-full object-cover" /></div>
          <div className="col-span-2 mt-10 overflow-hidden rounded-[var(--radius-card)]"><Photo slot="dining-2" sizes="(min-width: 1024px) 240px, 40vw" className="aspect-[3/5] h-full w-full object-cover" /></div>
        </Reveal>
        <Reveal delay={0.08}>
          <SectionHead eyebrow="Dining" title="Home-style meals, cooked fresh" lead="Stay with us and savor dishes crafted from fresh, local ingredients daily." />
          <figure className="mt-6 border-l-2 border-moon pl-4">
            <blockquote className="italic">&ldquo;The food was tasty, fresh, and served hot.&rdquo;</blockquote>
            <figcaption className="mt-1 text-sm text-muted">Suraj B., via Google</figcaption>
          </figure>
          <div className="mt-8"><MenuBlock /></div>
          <Link href="/dining" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-moon">More about dining <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
