import type { Metadata } from 'next';
import { ReservationCartClient } from '@/components/ReservationCartClient';

export const metadata: Metadata = {
  title: 'Reservation Bag',
  description:
    'Review up to 10 reserved items and generate your 24-hour in-store pickup code.',
};

export default function CartPage() {
  return <ReservationCartClient />;
}
