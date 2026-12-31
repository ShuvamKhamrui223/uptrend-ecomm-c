import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-28 text-center flex flex-col items-center gap-5">
      <p className="font-mono text-xs uppercase tracking-widest text-light-on-surface-variant">
        404 / Route Not Found
      </p>
      <h1 className="font-display text-4xl font-bold tracking-tight text-light-primary">
        We couldn&apos;t find that item on the floor.
      </h1>
      <p className="text-sm text-light-on-surface-variant max-w-md">
        The piece may have moved or sold out. Browse live in-store stock for same-day pickup at
        418 Mercer Street.
      </p>
      <Link
        href="/catalog"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Browse Catalog</span>
      </Link>
    </section>
  );
}
