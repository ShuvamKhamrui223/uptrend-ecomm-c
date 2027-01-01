'use client';

import Link from 'next/link';
import { Trash2, X, QrCode, ArrowRight } from 'lucide-react';
import { useReservation } from '@/context/ReservationContext';
import { STORE_INFO } from '@/data/products';
import { formatToINR } from '@/lib/utils';

export function BagDrawer() {
  const {
    items,
    totalCount,
    totalPrice,
    maxItems,
    isDrawerOpen,
    pickupHold,
    closeDrawer,
    removeItem,
    generatePickupCode,
  } = useReservation();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Reservation Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <aside className="w-full max-w-md h-full bg-light-surface border-l border-light-outline-variant flex flex-col">
        <div className="p-6 border-b border-light-outline-variant flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-light-on-surface">
              Reservation Bag
            </h2>
            <p className="font-mono text-xs text-light-on-surface-variant tabular-nums mt-0.5">
              {totalCount} / {maxItems} ITEMS RESERVED
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center hover:border-light-primary transition-colors"
            aria-label="Close reservation bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-3">
          {items.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center gap-4">
              <p className="text-sm text-light-on-surface-variant">
                Your reservation bag is empty. Add up to 10 in-store items for a 24h hold.
              </p>
              <Link
                href="/catalog"
                onClick={closeDrawer}
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-light-surface-container-low border border-light-outline-variant"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-lg object-cover bg-light-surface-container shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-light-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      Size {item.size} · Qty {item.qty} · {formatToINR(item.price * item.qty)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id, item.size)}
                  className="p-2 text-light-on-surface-variant hover:text-light-primary shrink-0"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}

          {pickupHold && items.length > 0 && (
            <div className="mt-2 p-4 rounded-xl bg-light-primary text-light-on-primary">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="px-2 py-0.5 rounded-full bg-success text-on-success font-semibold">
                  Active Hold
                </span>
                <span className="font-mono text-light-on-primary-container">VALID 24H</span>
              </div>
              <p className="font-mono text-2xl font-semibold tracking-wider tabular-nums">
                {pickupHold.code}
              </p>
              <p className="text-xs text-light-on-primary-container mt-1">
                Show at {STORE_INFO.shortAddress} counter · {pickupHold.itemCount} items
              </p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-lowest flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-light-on-surface-variant">Pay in Store</span>
            <span className="font-mono text-lg font-semibold text-light-on-surface tabular-nums">
              {formatToINR(totalPrice)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => void generatePickupCode('Alex Mercer')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container disabled:opacity-40"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Pickup Code</span>
            </button>
            <Link
              href="/cart"
              onClick={closeDrawer}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-xs font-semibold hover:border-light-primary"
            >
              <span>Full Bag</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
