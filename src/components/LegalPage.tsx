import { PageHero } from './PageHero';

export function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} />
      <section aria-label={title} className="section">
        <div className="wrap max-w-3xl">
          <p className="rounded-2xl bg-sand-soft p-4 text-sm">Draft text, pending review by the hotel&apos;s legal adviser. Last updated {updated}.</p>
          <div className="mt-8 grid gap-4 text-lg [&_h2]:mt-6 [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:grid [&_ul]:gap-1">{children}</div>
        </div>
      </section>
    </>
  );
}
