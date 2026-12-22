'use client';
import { useId, useRef, useState } from 'react';
import { Clock } from 'lucide-react';
import { nearby, nearbyTabs, type NearbyTab } from '@/data/nearby';

export function NearbyTabs() {
  const [tab, setTab] = useState<NearbyTab>('hospitals');
  const id = useId();
  const list = useRef<HTMLDivElement>(null);

  function onKey(e: React.KeyboardEvent) {
    const i = nearbyTabs.findIndex((t) => t.id === tab);
    let n = i;
    if (e.key === 'ArrowRight') n = (i + 1) % nearbyTabs.length;
    else if (e.key === 'ArrowLeft') n = (i - 1 + nearbyTabs.length) % nearbyTabs.length;
    else return;
    e.preventDefault();
    setTab(nearbyTabs[n].id);
    (list.current?.children[n] as HTMLElement)?.focus();
  }

  return (
    <div>
      <div ref={list} role="tablist" aria-label="Nearby places" className="no-scrollbar flex gap-2 overflow-x-auto pb-1" onKeyDown={onKey}>
        {nearbyTabs.map((t) => (
          <button key={t.id} id={`${id}-${t.id}`} role="tab" type="button" className="chip shrink-0" aria-selected={tab === t.id} aria-controls={`${id}-panel`} tabIndex={tab === t.id ? 0 : -1} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${tab}`} className="mt-4">
        <ul className="grid gap-3">
          {nearby[tab].map((p) => (
            <li key={p.name} className="card flex items-start justify-between gap-4 p-4">
              <div>
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-muted">{p.note}</p>
              </div>
              {p.minutes ? (
                <p className="flex shrink-0 items-center gap-1.5 rounded-full bg-moon-tint px-3 py-1 text-sm font-semibold text-moon-deep"><Clock className="h-4 w-4" aria-hidden="true" />approx. {p.minutes} min by taxi</p>
              ) : null}
            </li>
          ))}
        </ul>
        {tab === 'hospitals' || tab === 'business' ? <p className="mt-3 text-sm text-muted">Travel times for these are confirmed by the front desk. Call us for directions.</p> : <p className="mt-3 text-sm text-muted">Taxi times are indicative and change with traffic.</p>}
      </div>
    </div>
  );
}
