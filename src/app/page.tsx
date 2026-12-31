import { getProducts } from '@/lib/db';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Plus, Sparkles } from 'lucide-react';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { CategoryShowcase } from '@/components/CategoryShowcase';
import { IMG } from '@/data/products';
import Hero from '@/components/hero';
import AnnouncementBar from '@/components/ticker-strip';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const featuredProducts = (await getProducts()).filter((p) => p.featured);

  return (
    <div>
      {/* Editorial Hero */}
      <Hero />

      {/* Monochromatic Ticker Strip */}
      <AnnouncementBar />

      {/* Featured Products */}
      <FeaturedProducts products={featuredProducts} />

      {/* Store Categories */}
      <CategoryShowcase />


    </div>
  );
}
