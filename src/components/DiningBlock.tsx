import { Phone } from 'lucide-react';
import menu from '@/data/menu.json';
import { hotel, telHref } from '@/data/hotel';

type MenuItem = { name: string; description?: string; price?: number; veg?: boolean };
type Menu = { categories: { name: string; items: MenuItem[] }[] };

/** Renders the menu from src/data/menu.json. Empty-safe: no items shows "Menu coming soon". */
export function MenuBlock() {
  const cats = (menu as Menu).categories.filter((c) => c.items?.length);
  if (!cats.length) {
    return (
      <div className="card p-6 text-center md:p-8">
        <h3 className="text-2xl">Menu coming soon</h3>
        <p className="mx-auto mt-2 max-w-md text-muted">We are putting our menu online. For today&apos;s dishes and timings, call the restaurant desk.</p>
        <a href={telHref} className="btn btn-primary mt-5"><Phone className="h-5 w-5" aria-hidden="true" /> Call {hotel.phoneDisplay}</a>
      </div>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {cats.map((c) => (
        <section key={c.name} className="card p-6">
          <h3 className="text-2xl">{c.name}</h3>
          <ul className="mt-4 divide-y divide-line">
            {c.items.map((it) => (
              <li key={it.name} className="flex justify-between gap-4 py-3">
                <span><span className="font-semibold">{it.name}</span>{it.description && <span className="block text-sm text-muted">{it.description}</span>}</span>
                {typeof it.price === 'number' && <span className="font-semibold">Rs {it.price.toLocaleString('en-IN')}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
