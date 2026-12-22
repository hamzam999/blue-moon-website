import Image from 'next/image';

/** The Blue Moon Residency logo (public/bm-logo-trim.png: transparent, teal). */
export function Logo({ className = 'h-11 w-auto' }: { className?: string }) {
  return <Image src="/bm-logo-trim.png" alt="" width={397} height={259} className={`shrink-0 ${className}`} priority unoptimized />;
}
