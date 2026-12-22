import { Check } from 'lucide-react';
import { formatRs, priceNote, type Room } from '@/data/rooms';
import { BookButton } from './BookButton';
import { RoomGallery } from './RoomGallery';

export function RoomDetailBody({ room, sizes = '(min-width: 1024px) 560px, 100vw' }: { room: Room; sizes?: string }) {
  return (
    <div className="grid gap-6 p-5 md:grid-cols-2 md:gap-8 md:p-7">
      <RoomGallery slots={room.images} sizes={sizes} />
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-moon">{room.bed}</p>
        <p className="mt-2 font-display text-3xl">
          <span className="text-base font-sans text-muted">from </span>
          {formatRs(room.price)}
          <span className="text-base font-sans text-muted"> / night</span>
        </p>
        <p className="text-sm text-muted">{priceNote}</p>
        <p className="mt-4">{room.description}</p>
        {(room.size || room.occupancy) && (
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {room.size && (<div><dt className="text-muted">Room size</dt><dd className="font-semibold">{room.size}</dd></div>)}
            {room.occupancy && (<div><dt className="text-muted">Sleeps</dt><dd className="font-semibold">{room.occupancy}</dd></div>)}
          </dl>
        )}
        <h3 className="mt-5 font-sans text-base font-semibold">In this room</h3>
        <ul className="mt-2 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
          {room.features.map((f) => (
            <li key={f} className="flex gap-2 text-[0.9375rem]"><Check className="mt-1 h-4 w-4 shrink-0 text-moon" aria-hidden="true" />{f}</li>
          ))}
        </ul>
        <div className="mt-6">
          <BookButton room={room.id === 'executive' ? 'Executive' : 'Deluxe'} className="btn btn-primary w-full sm:w-auto">Check availability for this room</BookButton>
        </div>
      </div>
    </div>
  );
}
