import Link from 'next/link';
import { hotel, telHref } from '@/data/hotel';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap section text-center" aria-label="Page not found">
      <p className="eyebrow">404</p>
      <h1 className="h-section mt-3">We could not find that page</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted">The link may be old. Head back to the home page, or call the front desk on {hotel.phoneDisplay}.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <a href={telHref} className="btn btn-ghost">Call the desk</a>
      </div>
    </section>
  );
}
