'use client';
import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { contactSchema } from '@/lib/enquiry';
import { bookingAdapter } from '@/lib/bookingAdapter';
import { hotel, telHref } from '@/data/hotel';

export function ContactForm() {
  const [v, setV] = useState({ name: '', phone: '', note: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'done'>('idle');
  const doneRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (state === 'done') doneRef.current?.focus();
  }, [state]);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse({ kind: 'contact', ...v });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      const ids: Record<string, string> = { name: 'c-name', phone: 'c-phone', note: 'c-note' };
      const first = Object.keys(errs).find((k) => ids[k]);
      if (first) document.getElementById(ids[first])?.focus();
      return;
    }
    setErrors({});
    void bookingAdapter.submit(parsed.data); // opens WhatsApp with the message
    setState('done');
  }

  if (state === 'done') {
    return (
      <div className="card p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-moon" aria-hidden="true" />
        <h2 ref={doneRef} tabIndex={-1} className="mt-4 text-2xl outline-none">WhatsApp opened</h2>
        <p className="mt-2 text-muted">Press send in WhatsApp to deliver your message. If it did not open, message us on WhatsApp or call {hotel.phoneDisplay}.</p>
      </div>
    );
  }
  const err = (k: string) => (errors[k] ? <p id={`c-err-${k}`} className="mt-1 text-sm text-red-700">{errors[k]}</p> : null);
  const aria = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `c-err-${k}` : undefined });
  return (
    <form onSubmit={submit} noValidate className="card grid gap-4 p-5 md:p-7">
      <h2 className="text-2xl">Send us a message</h2>
      <div><label className="label" htmlFor="c-name">Your name</label><input id="c-name" className="field" autoComplete="name" value={v.name} onChange={set('name')} {...aria('name')} />{err('name')}</div>
      <div><label className="label" htmlFor="c-phone">Phone number</label><input id="c-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} {...aria('phone')} />{err('phone')}</div>
      <div><label className="label" htmlFor="c-note">Message</label><textarea id="c-note" rows={4} className="field" maxLength={1000} value={v.note} onChange={set('note')} {...aria('note')} />{err('note')}</div>
      <button type="submit" className="btn btn-primary">Send on WhatsApp</button>
      <p className="text-sm text-muted">Prefer to talk? <a className="font-semibold text-moon underline" href={telHref}>Call {hotel.phoneDisplay}</a>.</p>
    </form>
  );
}
