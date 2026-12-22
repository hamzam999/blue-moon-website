import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMeta, hotelSchema, faqSchema } from '@/lib/seo';
import { galleryOrder } from '@/data/images';
import { JsonLd } from '@/components/JsonLd';
import { Hero } from '@/components/Hero';
import { FactsStrip } from '@/components/FactsStrip';
import { RoomsSection } from '@/components/RoomsSection';
import { Pillars } from '@/components/Pillars';
import { Services } from '@/components/Services';
import { GalleryGrid } from '@/components/GalleryGrid';
import { DiningTeaser } from '@/components/DiningTeaser';
import { LocationBlock } from '@/components/LocationBlock';
import { Reviews } from '@/components/Reviews';
import { Faq } from '@/components/Faq';
import { FinalCta } from '@/components/FinalCta';
import { SectionHead } from '@/components/SectionHead';
import { Reveal } from '@/components/Reveal';
import { VideoPopup } from '@/components/VideoPopup';

export const metadata = pageMeta({
  title: 'Blue Moon Residency | Hotel in Sector 45, Gurugram',
  description: 'Clean A/C rooms from Rs 1,800 a night in Sector 45, Gurugram, near HUDA City Centre Metro. Free Wi-Fi, 24-hour desk and restaurant. Rated 4.5 on Google.',
  path: '/',
  home: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={hotelSchema()} />
      <JsonLd data={faqSchema()} />
      <VideoPopup />
      <Hero />
      <FactsStrip />
      <RoomsSection />
      <Pillars />
      <section aria-label="Services" className="section pt-0 bg-white">
        <div className="wrap"><Reveal><Services /></Reveal></div>
      </section>
      <section id="gallery" aria-label="Gallery" className="section">
        <div className="wrap">
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHead eyebrow="Gallery" title="A look around" />
            <Link href="/gallery" className="inline-flex min-h-11 items-center gap-2 font-semibold text-moon">All photos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Reveal>
          <div className="mt-8"><GalleryGrid slots={galleryOrder.slice(0, 9)} /></div>
        </div>
      </section>
      <DiningTeaser />
      <section id="location" aria-label="Location and nearby" className="section">
        <div className="wrap">
          <Reveal><SectionHead eyebrow="Location" title="Sector 45, Gurugram, near HUDA City Centre Metro" lead="Easy access to hospitals, the Cyber City business district and family attractions." /></Reveal>
          <div className="mt-10"><LocationBlock /></div>
        </div>
      </section>
      <Reviews />
      <Faq />
      <FinalCta />
    </>
  );
}
