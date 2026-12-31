import { randomInt } from 'node:crypto';
import { auth, currentUser } from '@clerk/nextjs/server';
import { db, release } from '@/lib/db';

const fail = (error: string, status: number) => Response.json({ error }, { status });
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return fail('Sign in to place an order.', 401);
  const body = await request.json().catch(() => null);
  const items: { id: string; size: string; qty: number }[] = body?.items;
  if (!Array.isArray(items) || !items.length || !items.every((i) =>
    typeof i?.id === 'string' && typeof i.size === 'string' && Number.isInteger(i.qty) && i.qty > 0))
    return fail('Your bag is empty or invalid.', 400);
  if (items.reduce((n, i) => n + i.qty, 0) > 10) return fail('Maximum 10 items per order.', 422);

  await release('expired');
  const sql = db();
  const [{ count }] = await sql`select count(*)::int as count from orders where user_id = ${userId} and status = 'pending'`;
  if (count >= 2) return fail('You already have 2 orders waiting for pickup.', 429);

  const rows = await sql`select id, price, data from products where id = any(${items.map((i) => i.id)})`;
  const found = new Map(rows.map((r) => [r.id, r]));
  if (!items.every((i) => found.get(i.id)?.data.sizes.includes(i.size)))
    return fail('An item or size in your bag is no longer available.', 409);

  const total = items.reduce((n, i) => n + found.get(i.id)!.price * i.qty, 0);
  const user = await currentUser();
  const name = String(body.customerName || user?.fullName || 'Customer').slice(0, 80);
  const code = 'NW-' + Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');

  try {
    // All or nothing: the stock >= 0 check rolls back the whole order if anything sold out.
    await sql.transaction([
      sql`insert into orders (code, user_id, customer_name, total) values (${code}, ${userId}, ${name}, ${total})`,
      ...items.flatMap((i) => [
        sql`update products set stock = stock - ${i.qty} where id = ${i.id}`,
        sql`insert into order_items select id, ${i.id}, ${found.get(i.id)!.data.name}, ${i.size}, ${found.get(i.id)!.price}, ${i.qty} from orders where code = ${code}`,
      ]),
    ]);
  } catch {
    return fail('Could not place the order. Something may have just sold out.', 409);
  }
  return Response.json({ code }, { status: 201 });
}
