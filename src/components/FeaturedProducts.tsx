'use client';

import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useReservation } from '@/context/ReservationContext';
import type { Product } from '@/types/store';

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const { addItem } = useReservation();

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-light-primary">
          Featured Products
        </h2>
        <span className="font-mono text-xs tracking-wider uppercase text-light-on-surface-variant">
          MAX 10 ITEMS PER PICKUP CODE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <article
            key={product.id}
            className="group relative rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container flex flex-col"
          >
            <Link href={`/products/${product.slug}`} className="block aspect-[4/5] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            <div className="bg-light-primary text-light-on-primary px-4 py-3.5 flex items-center justify-between gap-3">
              <Link href={`/products/${product.slug}`} className="flex items-baseline gap-2 min-w-0">
                <span className="text-sm font-semibold truncate">{product.name}</span>
                <span className="font-mono text-xs text-light-on-primary-container tabular-nums shrink-0">
                  ${product.price}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => addItem(product, product.defaultSize, true)}
                className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shrink-0 hover:bg-light-secondary-container transition-colors duration-150"
                aria-label={`Reserve ${product.name}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
