import { img } from '@/data/images';

type Props = {
  slot: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  alt?: string;
  blur?: boolean;
};

const set = (slot: string, widths: number[], ext: string) => widths.map((w) => `/images/${slot}-${w}.${ext} ${w}w`).join(', ');

/** AVIF + WebP + JPEG with explicit dimensions (no layout shift) and a 24px blur placeholder behind it. */
export function Photo({ slot, sizes, priority, className, style, alt, blur = true }: Props) {
  const m = img(slot);
  const fallbackW = m.widths.filter((w) => w <= 1080).pop() ?? m.widths[0];
  return (
    <picture>
      <source type="image/avif" srcSet={set(slot, m.widths, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set(slot, m.widths, 'webp')} sizes={sizes} />
      <img
        src={`/images/${slot}-${fallbackW}.jpg`}
        srcSet={set(slot, m.widths, 'jpg')}
        sizes={sizes}
        width={m.width}
        height={m.height}
        alt={alt ?? m.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        className={className}
        style={blur ? { backgroundImage: `url(${m.blur})`, backgroundSize: 'cover', ...style } : style}
      />
    </picture>
  );
}
