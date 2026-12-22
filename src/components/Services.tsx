import { services } from '@/data/services';
import { SectionHead } from './SectionHead';

export function Services({ heading = true }: { heading?: boolean }) {
  return (
    <div>
      {heading && <SectionHead eyebrow="Services" title="Everything for a comfortable stay" />}
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ id, label, detail, icon: Icon }) => (
          <li key={id} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-moon-tint text-moon"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <span className="leading-snug"><span className="block font-semibold">{label}</span><span className="text-sm text-muted">{detail}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
