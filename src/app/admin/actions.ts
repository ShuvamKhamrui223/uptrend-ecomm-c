'use server';
import { revalidatePath } from 'next/cache';
import { db, isAdmin, release } from '@/lib/db';

export async function finishOrder(form: FormData) {
  if (!(await isAdmin())) throw new Error('Not allowed');
  const code = String(form.get('code'));
  await release('expired');
  if (form.get('action') === 'cancel') await release('cancelled', code);
  else await db()`update orders set status = 'collected' where code = ${code} and status = 'pending'`;
  revalidatePath('/admin');
}

export async function addProduct(form: FormData) {
  if (!(await isAdmin())) throw new Error('Not allowed');
  const text = (k: string) => String(form.get(k) ?? '').trim();
  const price = Number(text('price')), stock = Number(text('stock'));
  const sizes = text('sizes').split(',').map((s) => s.trim()).filter(Boolean);
  const id = crypto.randomUUID(), name = text('name'), category = text('category'), image = text('image');
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + id.slice(0, 4);
  const data = { id, slug, sku: id.slice(0, 8), name, brand: text('brand'), category, categoryLabel: category,
    material: text('material'), materialDetail: text('material'), description: text('description'),
    price, sizes, defaultSize: sizes[0], stock, availability: 'in-stock', image, gallery: [image] };
  if (!name || !image || !sizes.length) throw new Error('Name, photo and sizes are required');
  await db()`insert into products values (${id}, ${slug}, ${price}, ${stock}, ${JSON.stringify(data)})`;
  revalidatePath('/', 'layout');
}
