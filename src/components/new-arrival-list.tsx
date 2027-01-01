import { ProductCard } from './product-card';
import { getProducts } from '@/db/queries';

export async function NewArrivalList() {
{/*const latest = [...(await getProducts())]
    .sort((a, b) => (b?.createdAt ?? 0) - (a?.createdAt ?? 0))
    .slice(0, 15);
  if (!latest.length) return null;
*/}
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
        <h2 className="font-display capitalize text-3xl md:text-4xl font-bold tracking-tight text-light-primary">
          New arrivals
        </h2>
        <span className="font-mono text-xs tracking-wider uppercase text-light-on-surface-variant">
          MAX 10 ITEMS PER PICKUP CODE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       {/* {latest.map((product) => (
          <ProductCard
          product={product}
          key={product.id}
          />
        ))}*/}
      </div>
    </section>
  );
}
