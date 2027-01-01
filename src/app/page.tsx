import Hero from '@/components/hero';
import AnnouncementBar from '@/components/ticker-strip';
import { NewArrivalList } from '@/components/new-arrival-list';
import { CategoryCards } from '@/components/CategoryShowcase';
import { Suspense } from 'react';
import Preloader from '@/components/preloader';


export default function HomePage() {


  return (
    <div>
      {/* Editorial Hero */}
      <Hero />

      {/* Monochromatic Ticker Strip */}
      <AnnouncementBar />

      {/* Featured Products */}
      <Suspense fallback={<Preloader />}>

        <NewArrivalList />
      </Suspense>

      {/* Store Categories */}
      <Suspense fallback={<Preloader />}>
        <CategoryCards />
      </Suspense>


    </div>
  );
}
