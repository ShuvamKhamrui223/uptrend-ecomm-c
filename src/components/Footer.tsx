'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { STORE_INFO } from '@/data/products';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  }

  return (
    <footer className="w-full bg-dark-surface text-dark-on-surface mt-16">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            Don&apos;t miss out
          </h2>
          <p className="text-sm text-dark-on-surface-variant max-w-md leading-relaxed">
            Get local restock alerts for sneakers, winter jackets, and seasonal denim drops.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              aria-label="Email address for restock alerts"
              className="flex-1 px-4 py-2.5 rounded-full bg-white text-light-on-surface text-sm placeholder:text-light-outline outline-none"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full border border-dark-outline-variant bg-dark-surface-container text-white text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-150 whitespace-nowrap"
            >
              {subscribed ? 'Subscribed' : 'Notify Me'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-dark-on-surface-variant mb-1">
              Store
            </p>
            <p className="text-white">{STORE_INFO.address}</p>
            <p className="text-dark-on-surface-variant">{STORE_INFO.hoursWeekday}</p>
            <p className="text-dark-on-surface-variant">{STORE_INFO.hoursSunday}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-dark-on-surface-variant mb-1">
              Pickup Flow
            </p>
            <Link href="/cart" className="text-white hover:underline">
              10-Item Bag Limit
            </Link>
            <Link href="/cart" className="text-white hover:underline">
              Instant Pickup Code
            </Link>
            <span className="text-dark-on-surface-variant">Pay on the Spot</span>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-dark-on-surface-variant mb-1">
              Categories
            </p>
            <Link href="/catalog?category=Sneakers" className="text-white hover:underline">
              Sneakers &amp; Runners
            </Link>
            <Link href="/catalog?category=Denim" className="text-white hover:underline">
              Denim &amp; Tees
            </Link>
            <Link href="/catalog?category=Winter+Jackets" className="text-white hover:underline">
              Jackets &amp; Blazers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
