'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, QrCode, Trash2 } from 'lucide-react';
import { useReservation } from '@/context/ReservationContext';
import { STORE_INFO } from '@/data/products';

export function ReservationCartClient() {
  const {
    items,
    totalCount,
    totalPrice,
    remainingSlots,
    maxItems,
    pickupHold,
    updateQty,
    removeItem,
    generatePickupCode,
  } = useReservation();

  const [customerName, setCustomerName] = useState('Alex Mercer');
  const [submitting, setSubmitting] = useState(false);

  const capacityPercent = Math.min(100, (totalCount / maxItems) * 100);

  async function handleGenerateCode() {
    setSubmitting(true);
    try {
      await generatePickupCode(customerName);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-light-outline-variant/60">
        <div className="flex items-center gap-3 text-xs">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 font-semibold text-light-primary hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Browsing</span>
          </Link>
          <span className="text-light-outline-variant">/</span>
          <span className="font-mono uppercase tracking-wider text-light-on-surface-variant">
            RESERVATION CART
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-xs font-medium text-success">
          <CheckCircle2 className="w-3.5 h-3.5" />
          No Online Payment · Pay at Counter
        </span>
      </div>

      {/* Title + Bag Limit Meter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 py-8">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-light-primary">
            Reservation Bag
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-1">
            Review up to {maxItems} items to hold for same-day pickup at {STORE_INFO.address}. Pay
            in store when you collect.
          </p>
        </div>

        <div className="w-full md:w-72 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-light-primary">Bag Limit</span>
            <span className="font-mono font-semibold text-light-primary tabular-nums">
              {totalCount} / {maxItems} ITEMS
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-light-surface-container-highest overflow-hidden">
            <div
              className="h-full rounded-full bg-light-primary transition-all duration-200"
              style={{ width: `${capacityPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-light-on-surface-variant">
            {remainingSlots === 0
              ? 'Maximum 10 items reached for one pickup code'
              : `${remainingSlots} slot${remainingSlots === 1 ? '' : 's'} remaining for this pickup code`}
          </p>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Line Items */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-14 text-center flex flex-col items-center gap-4">
              <h2 className="font-display text-2xl font-bold text-light-primary">
                Your reservation bag is empty
              </h2>
              <p className="text-sm text-light-on-surface-variant max-w-md">
                Browse in-store sneakers, denim, outerwear, and tees to hold up to 10 items for
                same-day counter pickup.
              </p>
              <Link
                href="/catalog"
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <article
                key={`${item.id}-${item.size}`}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Link
                    href={`/products/${item.slug}`}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-light-surface-container border border-light-outline-variant shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-surface-variant">
                      {item.category} · SIZE {item.size}
                    </span>
                    <Link
                      href={`/products/${item.slug}`}
                      className="text-base font-semibold text-light-primary hover:underline truncate"
                    >
                      {item.name}
                    </Link>
                    <span className="text-xs text-success font-medium">
                      Ready today · {STORE_INFO.shortAddress}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-5 self-end sm:self-center shrink-0">
                  <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low px-2 py-1 gap-3">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.size, -1)}
                      className="p-1 text-light-on-surface hover:text-light-primary"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-semibold w-4 text-center tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.size, 1)}
                      disabled={totalCount >= maxItems}
                      className="p-1 text-light-on-surface hover:text-light-primary disabled:opacity-35"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="font-mono text-base font-semibold text-light-primary w-16 text-right tabular-nums">
                    ${item.price * item.qty}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.size)}
                    className="p-1.5 text-light-on-surface-variant hover:text-light-primary"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Summary & Active Pickup Pass */}
        <aside className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-20">
          <div className="rounded-2xl border-2 border-light-primary bg-light-surface-container-lowest p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-light-primary">
                Pickup Summary
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-surface-variant">
                24H HOLD
              </span>
            </div>

            <div className="flex flex-col gap-2.5 text-xs border-b border-light-outline-variant pb-4">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Store Location</span>
                <span className="font-semibold text-light-primary">{STORE_INFO.shortAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Pickup Window</span>
                <span className="font-semibold text-light-primary">{STORE_INFO.pickupWindow}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Due Online Now</span>
                <span className="font-mono font-semibold text-success tabular-nums">$0.00</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-light-primary">Pay in Store</span>
              <span className="font-mono text-2xl font-semibold text-light-primary tabular-nums">
                ${totalPrice}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="pickup-name" className="text-xs font-medium text-light-on-surface">
                Name for Counter Pickup
              </label>
              <input
                id="pickup-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-low text-sm text-light-primary outline-none focus:border-light-primary"
              />
            </div>

            <button
              type="button"
              disabled={items.length === 0 || submitting}
              onClick={() => void handleGenerateCode()}
              className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors disabled:opacity-40"
            >
              <QrCode className="w-4 h-4" />
              <span>{submitting ? 'Generating Code…' : 'Get Pickup Code'}</span>
            </button>

            <p className="text-[11px] text-center text-light-on-surface-variant leading-relaxed">
              Show your unique code at the counter and pay by cash or card on the spot.
            </p>
          </div>

          {pickupHold && items.length > 0 && (
            <div className="rounded-2xl bg-light-primary text-light-on-primary p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-success text-on-success font-semibold">
                  Active Hold
                </span>
                <span className="font-mono text-light-on-primary-container">VALID 24H</span>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-light-on-primary-container">
                  Show at store counter
                </p>
                <p className="font-mono text-4xl font-semibold tracking-wider mt-1 tabular-nums">
                  {pickupHold.code}
                </p>
              </div>
              <p className="text-xs text-light-on-primary-container leading-relaxed">
                Reserved for <strong className="text-white">{pickupHold.customerName}</strong> ·{' '}
                {totalCount} item{totalCount === 1 ? '' : 's'} · Collect at {STORE_INFO.shortAddress}.
              </p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
