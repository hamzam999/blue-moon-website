'use client';
import { useEffect, useState } from 'react';
import { Sheet } from './Sheet';

const KEY = 'bm-video-seen';
// TODO(client): if the video has speech, add a WebVTT file (e.g. /video/christmas.en.vtt) and set its path here.
const CAPTIONS: string | null = null;

/** Opens once per browser session: after 20 s on the page or after scrolling past 50%, whichever is first.
 *  The video never autoplays (guest taps play). Waits if another sheet is already open. */
export function VideoPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    let done = false;
    let retry: ReturnType<typeof setTimeout> | undefined;
    const cleanup = () => {
      clearTimeout(timer);
      clearTimeout(retry);
      window.removeEventListener('scroll', onScroll);
    };
    const show = () => {
      if (done) return;
      if (document.querySelector('dialog[open]')) {
        retry = setTimeout(show, 2000); // do not stack on top of the booking or room sheet
        return;
      }
      done = true;
      sessionStorage.setItem(KEY, '1');
      cleanup();
      setOpen(true);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.5) show();
    };
    const timer = setTimeout(show, 20000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return cleanup;
  }, []);

  return (
    <Sheet open={open} onClose={() => setOpen(false)} label="Watch our video" variant="glass">
      <div className="flex justify-center bg-transparent bg-blur-[5px] p-3">
        <video controls playsInline preload="metadata" poster="/video/christmas-poster.jpg" className="max-h-[68dvh] w-auto max-w-full rounded-xl bg-black">
          <source src="/video/christmas.mp4" type="video/mp4" />
          {CAPTIONS && <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />}
          Your browser cannot play this video.
        </video>
      </div>
    </Sheet>
  );
}
