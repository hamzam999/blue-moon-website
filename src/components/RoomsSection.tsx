'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase, Check, Hospital, Users } from 'lucide-react';
import { formatRs, priceNote, rooms, type Room } from '@/data/rooms';
import { Photo } from './Photo';
import { Sheet } from './Sheet';
import { RoomDetailBody } from './RoomDetail';
import { BookButton } from './BookButton';
import { SectionHead } from './SectionHead';
import { Reveal } from './Reveal';

type Persona = 'business' | 'family' | 'hospital';

// Every point below comes from verified site copy, Google reviews or the nearby list.
const personas: Record<Persona, { label: string; icon: typeof Briefcase; room: Room['id']; title: string; points: string[] }> = {
  business: {
    label: 'Business trip',
    icon: Briefcase,
    room: 'executive',
    title: 'Executive Room',
    points: ['Work desk and seating area in the room', 'Free high-speed Wi-Fi', 'One guest called it "a perfect corporate stay" (Google review)'],
  },
  family: {
    label: 'Family stay',
    icon: Users,
    room: 'executive',
    title: 'Executive Room',
    points: ['Spacious room with a king-size bed', 'Restaurant on site and 24-hour room service', 'Appu Ghar and Leisure Valley Park are about 10 to 11 min by taxi'],
  },
  hospital: {
    label: 'Hospital visit',
    icon: Hospital,
    room: 'deluxe',
    title: 'Deluxe Room',
    points: ['Our lowest starting rate, Rs 1,800 a night', '24-hour front desk and room service for late arrivals', 'Near Medanta, Artemis and Fortis hospitals, ask the desk for travel time'],
  },
};

export function RoomsSection() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [openRoom, setOpenRoom] = useState<Room | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const recommended = persona ? personas[persona].room : null;

  function choose(p: Persona) {
    const next = persona === p ? null : p;
    setPersona(next);
    if (next && rail.current && window.matchMedia('(max-width: 767px)').matches) {
      const idx = rooms.findIndex((r) => r.id === personas[next].room);
      const card = rail.current.children[idx] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  return (
    <section id="rooms" aria-label="Rooms" className="section">
      <div className="wrap">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Rooms" title="Two room types, both with A/C, Wi-Fi and a private bathroom" />
            <Link href="/rooms" className="inline-flex min-h-11 items-center gap-2 font-semibold text-moon">All room details <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-8">
          <div className="card p-4 md:p-5">
            <p className="font-semibold">Find your room</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="What brings you to Gurugram?">
              {(Object.keys(personas) as Persona[]).map((p) => {
                const Icon = personas[p].icon;
                return (
                  <button key={p} type="button" className="chip" aria-pressed={persona === p} onClick={() => choose(p)}>
                    <Icon className="h-4 w-4" aria-hidden="true" /> {personas[p].label}
                  </button>
                );
              })}
            </div>
            <div aria-live="polite" className="mt-1">
              {persona && (
                <div className="mt-4 rounded-2xl bg-moon-tint p-4">
                  <p className="font-semibold text-moon-deep">We suggest the {personas[persona].title}</p>
                  <ul className="mt-2 grid gap-1.5">
                    {personas[persona].points.map((pt) => (
                      <li key={pt} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-moon" aria-hidden="true" />{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <div ref={rail} className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0">
          {rooms.map((room) => {
            const isRec = recommended === room.id;
            return (
              <article key={room.id} className={`card flex w-[86%] shrink-0 snap-center flex-col overflow-hidden transition-shadow md:w-auto ${isRec ? 'ring-2 ring-moon shadow-lift' : ''}`}>
                <button type="button" onClick={() => setOpenRoom(room)} aria-haspopup="dialog" className="group block text-left">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Photo slot={room.images[0]} sizes="(min-width: 768px) 560px, 86vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    {isRec && <span className="absolute left-3 top-3 rounded-full bg-moon px-3 py-1 text-sm font-semibold text-white">Suggested for you</span>}
                  </div>
                  <div className="px-5 pt-5">
                    <h3 className="text-2xl">{room.name}</h3>
                    <p className="mt-1 text-muted">{room.tagline}</p>
                  </div>
                </button>
                <div className="flex flex-1 flex-col px-5 pb-5">
                  <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                    {[room.bed, 'Air conditioning', 'Free Wi-Fi', 'Private bathroom'].map((f) => (
                      <li key={f} className="rounded-full bg-paper-2 px-3 py-1">{f}</li>
                    ))}
                  </ul>
                  <p className="mt-5 font-display text-3xl">
                    <span className="font-sans text-base text-muted">from </span>{formatRs(room.price)}<span className="font-sans text-base text-muted"> / night</span>
                  </p>
                  <p className="text-sm text-muted">{priceNote}</p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button type="button" className="btn btn-ghost flex-1" onClick={() => setOpenRoom(room)} aria-haspopup="dialog" aria-label={`View details, ${room.name}`}>View details</button>
                    <BookButton room={room.id === 'executive' ? 'Executive' : 'Deluxe'} className="btn btn-primary flex-1">Check availability</BookButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Sheet open={!!openRoom} onClose={() => setOpenRoom(null)} label={openRoom?.name ?? 'Room'} size="lg">
        {openRoom && <RoomDetailBody room={openRoom} sizes="(min-width: 960px) 460px, 100vw" />}
      </Sheet>
    </section>
  );
}
