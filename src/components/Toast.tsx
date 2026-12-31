'use client';

import { CheckCircle2, X } from 'lucide-react';
import { useReservation } from '@/context/ReservationContext';

export function Toast() {
  const { toastMessage, dismissToast } = useReservation();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold border border-dark-outline-variant"
    >
      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
      <span>{toastMessage}</span>
      <button
        type="button"
        onClick={dismissToast}
        className="ml-1 text-light-on-primary-container hover:text-white"
        aria-label="Dismiss notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
