import { ChevronDown } from 'lucide-react';
import { faq } from '@/data/faq';
import { SectionHead } from './SectionHead';

export function Faq() {
  return (
    <section id="faq" aria-label="Frequently asked questions" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <SectionHead eyebrow="Good to know" title="Questions guests ask" lead="Can't find yours? Message us on WhatsApp, the desk answers 24 hours." />
        </div>
        <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
          {faq.map((f) => (
            <details key={f.q} className="group px-5">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-moon transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-5 pr-8 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
