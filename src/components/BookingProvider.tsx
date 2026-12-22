'use client';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Sheet } from './Sheet';
import dynamic from 'next/dynamic';

// Loaded on first open: keeps zod and the form out of the initial home bundle.
const BookingForm = dynamic(() => import('./BookingForm').then((m) => m.BookingForm), { ssr: false, loading: () => <p className="px-5 py-8 text-center text-muted">Loading...</p> });

export type RoomChoice = 'Executive' | 'Deluxe' | 'No preference';
type Ctx = { open: (room?: RoomChoice) => void };
const BookingCtx = createContext<Ctx>({ open: () => {} });
export const useBooking = () => useContext(BookingCtx);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [room, setRoom] = useState<RoomChoice>('No preference');
  const [session, setSession] = useState(0);

  const open = useCallback((r?: RoomChoice) => {
    setRoom(r ?? 'No preference');
    setSession((s) => s + 1); // fresh form each time
    setOpen(true);
  }, []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <BookingCtx.Provider value={value}>
      {children}
      <Sheet open={isOpen} onClose={() => setOpen(false)} label="Check availability">
        <BookingForm key={session} initialRoom={room} onDone={() => setOpen(false)} />
      </Sheet>
    </BookingCtx.Provider>
  );
}
