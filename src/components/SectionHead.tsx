export function SectionHead({ eyebrow, title, lead, center = false, as: H = 'h2' }: { eyebrow?: string; title: string; lead?: string; center?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <H className="h-section">{title}</H>
      {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
    </div>
  );
}
