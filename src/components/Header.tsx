'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { hotel, homeSections, nav, telHref } from '@/data/hotel';
import { Logo } from './Logo';
import { BookButton } from './BookButton';

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('');
  const isHome = path === '/';

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    );
    homeSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [isHome]);

  return (
    <header className={`sticky top-0 z-40 border-b transition-all duration-300 ${scrolled || menu ? 'border-line bg-paper/95 shadow-[0_1px_0_rgb(0_0_0/0.02)] backdrop-blur' : 'border-transparent bg-paper/80 backdrop-blur-sm'}`}>
      <div className={`wrap flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? 'h-14' : 'h-[68px]'}`}>
        <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label={`${hotel.shortName}, home`}>
          <Logo className={`w-auto transition-all duration-300 ${scrolled ? 'h-10' : 'h-12'}`} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? 'page' : undefined} className={`flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-medium hover:bg-paper-2 ${path === n.href ? 'text-moon' : ''}`}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={telHref} className="hidden min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold lg:flex">
            <Phone className="h-4 w-4" aria-hidden="true" /> {hotel.phoneDisplay}
          </a>
          <BookButton className="btn btn-primary hidden !min-h-11 !px-5 md:inline-flex" />
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white md:hidden" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu((v) => !v)}>
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menu && (
        <nav id="mobile-menu" aria-label="Mobile" className="wrap grid gap-1 pb-4 md:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="flex min-h-12 items-center rounded-xl px-3 text-lg font-medium hover:bg-paper-2">
              {n.label}
            </Link>
          ))}
        </nav>
      )}

      {isHome && !menu && (
        <nav aria-label="Sections" className="md:hidden">
          <ul className="no-scrollbar wrap flex gap-2 overflow-x-auto pb-2.5">
            {homeSections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} data-active={active === s.id} className="chip !min-h-11 text-sm">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
