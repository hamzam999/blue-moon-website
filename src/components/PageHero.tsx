import { SectionHead } from './SectionHead';

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="border-b border-line bg-sand-soft/60">
      <div className="wrap py-12 md:py-20">
        <SectionHead as="h1" eyebrow={eyebrow} title={title} lead={lead} />
      </div>
    </div>
  );
}
