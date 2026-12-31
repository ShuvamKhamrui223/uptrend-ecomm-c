import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { getProducts } from '@/lib/db';
import { getProductBySlug } from '@/db/queries';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }
  return {
    title: product.name,
    description: product.description,
  };
}

/**
 * Next.js 16 Dynamic Route Server Component using async params Promise API.
 */
export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound();
  }

  //const relatedProducts = (await getProducts()).filter((p) => p.slug !== product.slug).slice(0, 3);

  return <ProductDetailClient product={product}  />;
}
