import { getProducts } from '@/db/queries';
import Link from 'next/link';

export async function CategoryCards() {
  const groups = new Map<string, { label: string; image: string; count: number }>();

  for (const p of await getProducts()) {
    const group = groups.get(p.category);
    if (group) group.count++;
    else groups.set(p.category, { label: p.categoryLabel, image: p.image, count: 1 });
  }
  if (!groups.size) return null;

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-8">
      <h2 className="text-2xl font-bold pb-4">Shop by category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...groups].map(([category, { label, image, count }]) => (
          <Link
            key={category}
            href={`/catalog?category=${encodeURIComponent(category)}`}
            className="group relative block aspect-square overflow-hidden rounded-2xl bg-light-surface-container"
          >
            <img
              src={image.startsWith('https://ik.imagekit.io/') ? `${image}${image.includes('?') ? '&' : '?'}tr=w-500,q-75` : image}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-white">
              <p className="font-bold">{label}</p>
              <p className="text-xs">{count} {count === 1 ? 'item' : 'items'}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}