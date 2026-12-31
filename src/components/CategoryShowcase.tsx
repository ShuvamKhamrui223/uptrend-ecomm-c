'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { STORE_CATEGORY_LINKS } from '@/data/products';

export function CategoryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STORE_CATEGORY_LINKS[activeIndex];

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 flex flex-col">
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-light-primary leading-tight mb-6">
          Store
          <br />
          Categories
        </h2>

        <div className="border-t border-light-outline-variant">
          {STORE_CATEGORY_LINKS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <Link
                key={item.label}
                href={`/catalog?category=${encodeURIComponent(item.category)}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className="flex items-center justify-between gap-4 py-5 border-b border-light-outline-variant group transition-colors"
              >
                <span
                  className={`text-base transition-colors ${
                    isActive
                      ? 'font-semibold text-light-primary'
                      : 'text-light-on-surface-variant group-hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </span>
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
