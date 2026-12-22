'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { img } from '@/data/images';
import { Photo } from './Photo';

export function GalleryGrid({ slots, eager = 0 }: { slots: string[]; eager?: number }) {
  const [at, setAt] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touch = useRef<number | null>(null);

  const close = useCallback(() => dlg.current?.close(), []);
  const step = useCallback((d: number) => setAt((i) => (i === null ? i : (i + d + slots.length) % slots.length)), [slots.length]);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (at !== null && !d.open) {
      d.showModal();
      document.body.classList.add('scroll-lock');
    }
  }, [at]);

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-4">
        {slots.map((s, i) => {
          const m = img(s);
          return (
            <li key={s} className="mb-3 break-inside-avoid md:mb-4">
              <button
                type="button"
                className="group block w-full overflow-hidden rounded-2xl"
                style={{ aspectRatio: `${m.width} / ${m.height}` }}
                aria-haspopup="dialog"
                aria-label={`Open photo: ${m.alt}`}
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setAt(i);
                }}
              >
                <Photo slot={s} sizes="(min-width: 1200px) 380px, (min-width: 768px) 33vw, 50vw" priority={i < eager} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" alt="" />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dlg}
        className="lightbox"
        aria-label="Photo gallery"
        onClose={() => {
          document.body.classList.remove('scroll-lock');
          setAt(null);
          opener.current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        onPointerDown={(e) => { touch.current = e.clientX; }}
        onPointerUp={(e) => {
          if (touch.current === null) return;
          const dx = e.clientX - touch.current;
          touch.current = null;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
      >
        {at !== null && (
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-sm text-white/80" aria-live="polite">{at + 1} / {slots.length}</p>
              <button type="button" onClick={close} aria-label="Close gallery" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X className="h-5 w-5" /></button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-16">
              <Photo key={slots[at]} slot={slots[at]} sizes="100vw" priority blur={false} className="h-auto max-h-[72dvh] w-auto max-w-full rounded-xl object-contain" />
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:grid"><ChevronLeft className="h-6 w-6" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:grid"><ChevronRight className="h-6 w-6" /></button>
            </div>
            <p className="mx-auto max-w-2xl px-5 py-4 text-center text-sm text-white/85">{img(slots[at]).alt}</p>
            <div className="flex justify-center gap-3 pb-5 md:hidden">
              <button type="button" onClick={() => step(-1)} className="btn btn-outline-light !min-h-11">Previous</button>
              <button type="button" onClick={() => step(1)} className="btn btn-outline-light !min-h-11">Next</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
