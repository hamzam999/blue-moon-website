'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { bookingSchema, nightsBetween, prettyDate, toISODate, type BookingEnquiry } from '@/lib/enquiry';
import { bookingAdapter, type SubmitResult } from '@/lib/bookingAdapter';
import { hotel, telHref } from '@/data/hotel';
import type { RoomChoice } from './BookingProvider';

const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  return toISODate(d);
};

export function BookingForm({ initialRoom, onDone }: { initialRoom: RoomChoice; onDone: () => void }) {
  const today = useMemo(() => toISODate(new Date()), []);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(addDays(today, 1));
  const [guests, setGuests] = useState(2);
  const [room, setRoom] = useState<RoomChoice>(initialRoom);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ r: SubmitResult; data: BookingEnquiry } | null>(null);

  useEffect(() => {
    if (result) doneRef.current?.focus();
  }, [result]);

  const onCheckIn = (v: string) => {
    setCheckIn(v);
    if (v && checkOut <= v) setCheckOut(addDays(v, 1));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const parsed = bookingSchema.safeParse({ kind: 'booking', checkIn, checkOut, guests, room, name, phone, note });
    if (!parsed.success || checkIn < today) {
      const errs: Record<string, string> = {};
      if (checkIn < today) errs.checkIn = 'Check-in cannot be in the past';
      if (!parsed.success) for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      const ids: Record<string, string> = { checkIn: 'b-in', checkOut: 'b-out', name: 'b-name', phone: 'b-phone', guests: 'b-guests', room: 'b-room' };
      const first = Object.keys(errs).find((k) => ids[k]);
      if (first) document.getElementById(ids[first])?.focus();
      return;
    }
    setErrors({});
    setSending(true);
    const r = await bookingAdapter.submit(parsed.data); // opens WhatsApp inside this click gesture
    setSending(false);
    setResult({ r, data: parsed.data });
  }

  if (result) {
    const { r, data } = result;
    const n = nightsBetween(data.checkIn, data.checkOut);
    return (
      <div className="px-5 py-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-moon" aria-hidden="true" />
        <h3 ref={doneRef} tabIndex={-1} className="mt-4 text-2xl outline-none">Request ready, {data.name.split(' ')[0]}</h3>
        <p className="mx-auto mt-2 max-w-sm text-muted">
          {data.room} room, {prettyDate(data.checkIn)} to {prettyDate(data.checkOut)} ({n} night{n > 1 ? 's' : ''}), {data.guests} guest{data.guests > 1 ? 's' : ''}.
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm text-muted">
          WhatsApp opened with your details, just press send there. If WhatsApp did not open, use the button below or call us. We reply with availability and the exact rate for your dates.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a className="btn btn-primary" href={r.whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Open WhatsApp again
          </a>
          <a className="btn btn-ghost" href={telHref}>
            <Phone className="h-5 w-5" aria-hidden="true" /> {hotel.phoneDisplay}
          </a>
        </div>
        <button type="button" onClick={onDone} className="mt-4 min-h-11 text-sm font-semibold text-moon underline underline-offset-4">
          Close
        </button>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <p className="mt-1 text-sm text-red-700" id={`err-${k}`}>{errors[k]}</p> : null);
  const aria = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `err-${k}` : undefined });

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 px-5 py-5">
      <p className="text-sm text-muted">No payment needed. We reply on WhatsApp or phone with availability and the rate.</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="b-in">Check-in</label>
          <input id="b-in" type="date" className="field" min={today} value={checkIn} onChange={(e) => onCheckIn(e.target.value)} required {...aria('checkIn')} />
          {err('checkIn')}
        </div>
        <div>
          <label className="label" htmlFor="b-out">Check-out</label>
          <input id="b-out" type="date" className="field" min={addDays(checkIn || today, 1)} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required {...aria('checkOut')} />
          {err('checkOut')}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="b-guests">Guests</label>
          <select id="b-guests" className="field" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="b-room">Room</label>
          <select id="b-room" className="field" value={room} onChange={(e) => setRoom(e.target.value as RoomChoice)}>
            <option>Executive</option>
            <option>Deluxe</option>
            <option>No preference</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="b-name">Your name</label>
        <input id="b-name" className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required {...aria('name')} />
        {err('name')}
      </div>
      <div>
        <label className="label" htmlFor="b-phone">Phone number</label>
        <input id="b-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" value={phone} onChange={(e) => setPhone(e.target.value)} required {...aria('phone')} />
        {err('phone')}
      </div>
      <div>
        <label className="label" htmlFor="b-note">Note <span className="font-normal text-muted">(optional)</span></label>
        <textarea id="b-note" rows={2} className="field" maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary w-full" disabled={sending}>
        {sending ? 'Sending...' : 'Send on WhatsApp'}
      </button>
      <p className="text-center text-xs text-muted">
        Prefer to talk? <a className="font-semibold text-moon underline underline-offset-2" href={telHref}>Call {hotel.phoneDisplay}</a>. We never ask for card details.
      </p>
    </form>
  );
}
