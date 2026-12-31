import { neon } from '@neondatabase/serverless';
import { auth, currentUser } from '@clerk/nextjs/server';
import type { Product } from '@/types/store';

export const db = () => neon(process.env.DATABASE_URL!);

export async function getProducts(): Promise<Product[]> {
  const rows = await db()`select data, price, stock from products where stock > 0 order by id`;
  return rows.map((r) => ({ ...(r.data as Product), price: r.price, stock: r.stock,
    availability: r.stock <= 3 ? 'low-stock' : 'in-stock' }));
}

/** Puts stock back for cancelled or expired orders, in one atomic statement. */
export async function release(status: 'expired' | 'cancelled', code: string | null = null) {
  await db()`with x as (update orders set status = ${status} where status = 'pending'
      and (code = ${code} or (${code}::text is null and expires_at < now())) returning id),
    q as (select product_id, sum(qty) qty from order_items where order_id in (select id from x) group by product_id)
    update products p set stock = p.stock + q.qty from q where p.id = q.product_id`;
}


export async function isAdmin() {
  const user = await currentUser();
    return user?.publicMetadata.role === 'admin';
    }