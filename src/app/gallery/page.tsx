import { pageMeta } from '@/lib/seo';
import { galleryOrder } from '@/data/images';
import { PageHero } from '@/components/PageHero';
import { GalleryGrid } from '@/components/GalleryGrid';
import { FinalCta } from '@/components/FinalCta';

export const metadata = pageMeta({
  title: 'Photo gallery: rooms, lobby and garden at Blue Moon Residency',
  description: 'Photos of Blue Moon Residency in Sector 45, Gurugram: Executive and Deluxe rooms, lobby, washroom, garden and dining.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Take a look inside" lead="Tap any photo to see it larger. Swipe or use the arrow keys to move between photos." />
      <section aria-label="Photos" className="section"><div className="wrap"><GalleryGrid slots={galleryOrder} eager={2} /></div></section>
      <FinalCta />
    </>
  );
}
