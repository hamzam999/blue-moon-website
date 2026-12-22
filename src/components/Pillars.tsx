import { Moon, Smile, Sparkles } from 'lucide-react';
import { SectionHead } from './SectionHead';
import { Reveal } from './Reveal';

// Pillars drawn from real Google reviews. Quotes are verbatim.
const pillars = [
  { icon: Sparkles, title: 'Clean and comfortable', text: 'Spotless rooms, fresh linen and a bed guests keep mentioning.', quote: 'The room was spotless, spacious, and beautifully designed.', who: 'Naveen S.' },
  { icon: Smile, title: 'Friendly 24-hour service', text: 'A front desk that is always open and a team that lets you rest.', quote: 'The staff is respectful, supportive, and ensures guests are never disturbed.', who: 'Ravindra S.' },
  { icon: Moon, title: 'Quiet and good value', text: 'A calm place to work or recover, at rates that stay sensible.', quote: 'The property gives you a peaceful environment and everything you need for your stay.', who: 'Nipun W.' },
];

export function Pillars() {
  return (
    <section id="why" aria-label="Why guests choose us" className="section bg-white">
      <div className="wrap">
        <Reveal><SectionHead eyebrow="Why guests choose us" title="What guests say, in three words: clean, kind, calm" center /></Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text, quote, who }, i) => (
            <Reveal key={title} as="li" delay={i * 0.08} className="rounded-[var(--radius-card)] border border-line bg-paper p-6">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-moon text-white"><Icon className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="mt-5 text-2xl">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
              <figure className="mt-5 border-t border-line pt-4">
                <blockquote className="text-[0.9375rem] italic">&ldquo;{quote}&rdquo;</blockquote>
                <figcaption className="mt-2 text-sm text-muted">{who}, via Google</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
