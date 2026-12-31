'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useClerk } from '@clerk/nextjs';
import { STORE_INFO } from '@/data/products';
import type { BagItem, PickupHold, Product } from '@/types/store';

const STORAGE_KEY = 'northward_reservation_bag_v1';

interface ReservationContextValue {
  items: BagItem[];
  totalCount: number;
  totalPrice: number;
  remainingSlots: number;
  maxItems: number;
  isDrawerOpen: boolean;
  pickupHold: PickupHold | null;
  toastMessage: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, size?: string, openAfterAdd?: boolean) => boolean;
  removeItem: (id: string, size: string) => void;
  updateQty: (id: string, size: string, delta: number) => void;
  clearBag: () => void;
  generatePickupCode: (customerName: string) => Promise<PickupHold | null>;
  dismissToast: () => void;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function ReservationProvider({ children }: { children: React.ReactNode }) {
  const { openSignIn } = useClerk();
  const [items, setItems] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [pickupHold, setPickupHold] = useState<PickupHold | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BagItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Fall back to default initial bag if storage is unavailable
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [items, hydrated]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items],
  );

  const remainingSlots = Math.max(0, STORE_INFO.maxReservationItems - totalCount);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  const addItem = useCallback(
    (product: Product, size?: string, openAfterAdd = false): boolean => {
      if (totalCount >= STORE_INFO.maxReservationItems) {
        showToast(`Bag limit reached (${STORE_INFO.maxReservationItems}/10 items max)`);
        setIsDrawerOpen(true);
        return false;
      }

      const chosenSize = size ?? product.defaultSize;
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (i) => i.id === product.id && i.size === chosenSize,
        );
        if (existingIndex >= 0) {
          return prev.map((entry, idx) =>
            idx === existingIndex ? { ...entry, qty: entry.qty + 1 } : entry,
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            slug: product.slug,
            name: product.name,
            category: product.category,
            size: chosenSize,
            price: product.price,
            qty: 1,
            image: product.image,
          },
        ];
      });

      showToast(`Reserved ${product.name} (${chosenSize})`);
      if (openAfterAdd) {
        setIsDrawerOpen(true);
      }
      return true;
    },
    [totalCount, showToast],
  );

  const removeItem = useCallback(
    (id: string, size: string) => {
      setItems((prev) => prev.filter((item) => !(item.id === id && item.size === size)));
      showToast('Item removed from reservation bag');
    },
    [showToast],
  );

  const updateQty = useCallback(
    (id: string, size: string, delta: number) => {
      if (delta > 0 && totalCount >= STORE_INFO.maxReservationItems) {
        showToast(`Maximum ${STORE_INFO.maxReservationItems} items per pickup code`);
        return;
      }
      setItems((prev) =>
        prev
          .map((item) =>
            item.id === id && item.size === size
              ? { ...item, qty: item.qty + delta }
              : item,
          )
          .filter((item) => item.qty > 0),
      );
    },
    [totalCount, showToast],
  );

  const clearBag = useCallback(() => {
    setItems([]);
    setPickupHold(null);
  }, []);

  const generatePickupCode = useCallback(
    async (rawName: string): Promise<PickupHold | null> => {
      if (totalCount === 0) return null;
      try {
        const res = await fetch('/api/reservations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ customerName: rawName.trim(), items: items.map((i) => ({ id: i.id, size: i.size, qty: i.qty })) }),
        });
        if (res.status === 401) { openSignIn(); return null; }
        const data = await res.json();
        if (!res.ok) { showToast(data.error); return null; }
        window.localStorage.setItem(STORAGE_KEY, '[]');
        window.location.assign('/orders');
      } catch {
        showToast('Could not place the order. Check your connection and try again.');
      }
      return null;
    },
    [items, totalCount, showToast, openSignIn],
  );

  const value = useMemo<ReservationContextValue>(
    () => ({
      items,
      totalCount,
      totalPrice,
      remainingSlots,
      maxItems: STORE_INFO.maxReservationItems,
      isDrawerOpen,
      pickupHold,
      toastMessage,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQty,
      clearBag,
      generatePickupCode,
      dismissToast,
    }),
    [
      items,
      totalCount,
      totalPrice,
      remainingSlots,
      isDrawerOpen,
      pickupHold,
      toastMessage,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQty,
      clearBag,
      generatePickupCode,
      dismissToast,
    ],
  );

  return (
    <ReservationContext.Provider value={value}>
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error('useReservation must be used within a ReservationProvider');
  }
  return ctx;
}
