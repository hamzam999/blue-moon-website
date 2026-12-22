'use client';
import { useBooking, type RoomChoice } from './BookingProvider';

export function BookButton({ room, className = 'btn btn-primary', children = 'Check availability' }: { room?: RoomChoice; className?: string; children?: React.ReactNode }) {
  const { open } = useBooking();
  return (
    <button type="button" className={className} onClick={() => open(room)} aria-haspopup="dialog">
      {children}
    </button>
  );
}
