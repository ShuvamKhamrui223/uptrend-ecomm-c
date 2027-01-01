'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus, ShoppingBag, Store } from 'lucide-react';
import { useReservation } from '@/context/ReservationContext';
import { STORE_INFO } from '@/data/products';
import type { Product } from '@/types/store';
import Image from 'next/image';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { totalCount, maxItems, addItem } = useReservation();
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);
  const [activeImage, setActiveImage] = useState(product.gallery[0] ?? product.image);

  const capacityPercent = Math.min(100, (totalCount / maxItems) * 100);
  const isLow = product.availability === 'low-stock';

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-8">
      {/* Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
        <div className="flex items-center gap-3 text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-light-primary hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Storefront</span>
          </Link>
          <span className="text-light-outline-variant">/</span>
          <span className="font-mono uppercase tracking-wider text-light-on-surface-variant">
          <Link href={`/catalog?category=${encodeURIComponent(product.category)}`} className="uppercase hover:underline">
  {product.categoryLabel}
</Link>
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-xs font-medium text-success">
          <Store className="w-3.5 h-3.5" />
          Ready Today · {STORE_INFO.shortAddress}
        </span>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Gallery */}
        <div className="flex flex-col gap-4">
          <div className="aspect-[5/4] rounded-2xl overflow-hidden bg-light-surface-container border border-light-outline-variant">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Purchase / Reserve Panel */}
        <div className=" flex flex-col gap-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs tracking-wider text-light-on-surface-variant">
                SKU {product.sku}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                  isLow ? 'bg-warning text-on-warning' : 'bg-success text-on-success'
                }`}
              >
                {isLow ? 'Low Stock' : 'In Stock'}
              </span>
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-light-primary">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mt-2">
              <span className="font-mono text-2xl font-semibold text-light-primary tabular-nums">
                ${product.price}
              </span>
              <span className="text-xs text-light-on-surface-variant">
                Pay on the spot at pickup
              </span>
            </div>
          </div>

          <p className="text-sm text-light-on-surface-variant leading-relaxed">
            {product.description}
          </p>

          {/* Size Selector */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-light-primary">Select Size</span>
              <span className="font-mono text-light-on-surface-variant tabular-nums">
                {selectedSize} · {product.stock} LEFT IN STORE
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 rounded-full border font-mono text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bag Capacity Meter */}
          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-light-primary">Reservation Bag Capacity</span>
              <span className="font-mono font-semibold text-light-primary tabular-nums">
                {totalCount} / {maxItems} RESERVED
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-highest overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-200"
                style={{ width: `${capacityPercent}%` }}
              />
            </div>
            <p className="text-xs text-light-on-surface-variant">
              Add up to 10 items per pickup code. No online payment required.
            </p>
          </div>

          {/* Add to Bag CTA */}
          <button
            type="button"
            onClick={() => addItem(product, selectedSize, true)}
            className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              Add to Bag ({selectedSize}) — ${product.price}
            </span>
          </button>

          {/* Store Metadata */}
          <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant text-xs">
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="font-semibold text-light-primary">Pickup Location</span>
              <span className="text-light-on-surface-variant">
                {STORE_INFO.shortAddress} · {STORE_INFO.pickupWindow}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="font-semibold text-light-primary">Hold &amp; Payment</span>
              <span className="text-light-on-surface-variant">
                24h Hold · Pay Cash or Card in Store
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="font-semibold text-light-primary">Materials</span>
              <span className="text-light-on-surface-variant">{product.materialDetail}</span>
            </div>
          </div>
        </div>
      </div>

      {/* More in Store 
      <div className="mt-20">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-light-primary">
            More in Store
          </h2>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-primary hover:underline"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProducts.map((rel) => (
            <article
              key={rel.id}
              className="rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container flex flex-col"
            >
              <Link href={`/products/${rel.slug}`} className="block aspect-[4/5] overflow-hidden">
                <img
                  src={rel.image}
                  alt={rel.name}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                />
              </Link>
              <div className="bg-light-primary text-light-on-primary px-4 py-3.5 flex items-center justify-between gap-3">
                <Link href={`/products/${rel.slug}`} className="flex items-baseline gap-2 min-w-0">
                  <span className="text-sm font-semibold truncate">{rel.name}</span>
                  <span className="font-mono text-xs text-light-on-primary-container tabular-nums shrink-0">
                    ${rel.price}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => addItem(rel, rel.defaultSize, true)}
                  className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shrink-0 hover:bg-light-secondary-container"
                  aria-label={`Reserve ${rel.name}`}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>*/}
    </section>
  );
}
