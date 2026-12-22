'use client';
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  size?: 'md' | 'lg';
  children: React.ReactNode;
};

/** Native <dialog>: focus trap, Esc, inert background for free. Bottom sheet on mobile, modal on desktop. */
export function Sheet({ open, onClose, label, size = 'md', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.body.classList.add('scroll-lock');
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => () => document.body.classList.remove('scroll-lock'), []);

  return (
    <dialog
      ref={ref}
      className={`sheet ${size === 'lg' ? 'sheet-lg' : 'sheet-md'}`}
      aria-label={label}
      onClose={() => {
        document.body.classList.remove('scroll-lock');
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {open && (
        <>
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
            <h2 className="font-display text-xl">{label}</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full hover:bg-paper-2">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain">{children}</div>
        </>
      )}
    </dialog>
  );
}
