'use client';
import Link from 'next/link';
import { useReservation } from '@/context/ReservationContext';
import { formatToINR } from '@/lib/utils';
import type { Product } from '@/types/store';

const resize = (src: string, width: number) =>
  src.startsWith('https://ik.imagekit.io/')
    ? `${src}${src.includes('?') ? '&' : '?'}tr=w-${width},q-75`
    : src;

type Props = { product: Product; className?: string };

export function ProductCard({ product, className = '' }: Props) {
  const { addItem } = useReservation();
  const href = `/products/${product.slug}`;
  const soldOut = product.stock <= 0;

  return (
    <article className={`flex flex-col rounded-2xl border border-light-outline-variant overflow-hidden ${className}`}>
      <Link href={href} className="block aspect-[4/5] bg-light-surface-container">
        <img
          src={resize(product.image, 500)}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-xs uppercase text-light-on-surface-variant">{product.brand}</p>
        <Link href={href} className="font-semibold hover:underline">{product.name}</Link>
        <p className="font-mono font-semibold">{formatToINR(product.price)}</p>
        <p className="text-xs">
          {soldOut ? 'Out of stock' : product.stock <= 3 ? `Only ${product.stock} left` : 'In stock'}
        </p>
        
      </div>
    </article>
  );
}