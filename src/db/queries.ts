import 'server-only';
import { randomInt } from 'node:crypto';
import { auth, currentUser } from '@clerk/nextjs/server';

import type { Product } from '@/types/store';
import { isAdmin,db } from '@/lib/db';

export type CartItem = { id: string; size: string; qty: number };
export type NewProduct = Omit<Product, 'id' | 'slug' | 'sku' | 'availability'>;

// ---------- private helpers ----------

async function requireAdmin() {
  if (!(await isAdmin())) throw new Error('Not allowed');
}

/** Returns stock to the shelf for cancelled or expired orders. */
async function release(status: 'expired' | 'cancelled', code: string | null = null) {
  await db()`with x as (update orders set status = ${status} where status = 'pending'
      and (code = ${code} or (${code}::text is null and expires_at < now())) returning id),
    q as (select product_id, sum(qty) qty from order_items where order_id in (select id from x) group by product_id)
    update products p set stock = p.stock + q.qty from q where p.id = q.product_id`;
}

// ---------- shop ----------

export async function getProducts(): Promise<Product[]> {
  const rows = await db()`select data, price, stock from products where stock > 0 order by id`;
  return rows.map((r) => ({
    ...(r.data as Product),
    price: r.price,
    stock: r.stock,
    availability: r.stock <= 3 ? 'low-stock' : 'in-stock',
  }));
}

export async function getProductBySlug(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}

// ---------- customer (signed in) ----------

export async function getMyOrders() {
  const { userId } = await auth.protect();
  await release('expired');
  return db()`select code, status, total, expires_at from orders
    where user_id = ${userId} order by id desc limit 20`;
}

export async function placeOrder(
  items: CartItem[],
  customerName?: string,
): Promise<{ code: string } | { error: string; status: number }> {
  const { userId } = await auth();
  if (!userId) return { error: 'Sign in to place an order.', status: 401 };

  const valid = Array.isArray(items) && items.length > 0 && items.every(
    (i) => typeof i?.id === 'string' && typeof i.size === 'string' && Number.isInteger(i.qty) && i.qty > 0,
  );
  if (!valid) return { error: 'Your bag is empty or invalid.', status: 400 };
  if (items.reduce((n, i) => n + i.qty, 0) > 10) return { error: 'Maximum 10 items per order.', status: 422 };

  await release('expired');
  const sql = db();
  const [{ count }] = await sql`select count(*)::int as count from orders
    where user_id = ${userId} and status = 'pending'`;
  if (count >= 2) return { error: 'You already have 2 orders waiting for pickup.', status: 429 };

  const rows = await sql`select id, price, data from products where id = any(${items.map((i) => i.id)})`;
  const found = new Map(rows.map((r) => [r.id, r]));
  if (!items.every((i) => found.get(i.id)?.data.sizes.includes(i.size))) {
    return { error: 'An item or size in your bag is no longer available.', status: 409 };
  }

  const total = items.reduce((n, i) => n + found.get(i.id)!.price * i.qty, 0);
  const user = await currentUser();
  const name = String(customerName || user?.fullName || 'Customer').slice(0, 80);
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = 'NW-' + Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join('');

  try {
    // All or nothing: the stock >= 0 check rolls everything back if an item sold out.
    await sql.transaction([
      sql`insert into orders (code, user_id, customer_name, total) values (${code}, ${userId}, ${name}, ${total})`,
      ...items.flatMap((i) => [
        sql`update products set stock = stock - ${i.qty} where id = ${i.id}`,
        sql`insert into order_items select id, ${i.id}, ${found.get(i.id)!.data.name}, ${i.size},
          ${found.get(i.id)!.price}, ${i.qty} from orders where code = ${code}`,
      ]),
    ]);
  } catch {
    return { error: 'Could not place the order. Something may have just sold out.', status: 409 };
  }
  return { code };
}

// ---------- admin ----------

export async function getPendingOrders() {
  await requireAdmin();
  await release('expired');
  return db()`select o.code, o.customer_name, o.total,
    string_agg(i.qty || ' x ' || i.name || ' (' || i.size || ')', ', ') as items
    from orders o join order_items i on i.order_id = o.id
    where o.status = 'pending' group by o.id order by o.id`;
}

export async function getAllProducts() {
  await requireAdmin();
  return db()`select id, price, stock, data->>'name' as name,
    data->>'slug' as slug, data->>'image' as image
    from products order by stock, data->>'name'`;
}

export async function collectOrder(code: string) {
  await requireAdmin();
  await release('expired');
  await db()`update orders set status = 'collected' where code = ${code} and status = 'pending'`;
}

export async function cancelOrder(code: string) {
  await requireAdmin();
  await release('expired');
  await release('cancelled', code);
}

export async function createProduct(input: NewProduct) {
  await requireAdmin();
  const id = crypto.randomUUID();
  const slug = input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + id.slice(0, 4);
  const data: Product = { ...input, id, slug, sku: id.slice(0, 8), availability: 'in-stock' };
  await db()`insert into products (id, slug, price, stock, data)
    values (${id}, ${slug}, ${input.price}, ${input.stock}, ${JSON.stringify(data)})`;
}
