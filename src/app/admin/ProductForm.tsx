'use client';
import { useState } from 'react';
import { upload } from '@imagekit/next';
import { addProduct } from './actions';

const CATEGORIES = ['Sneakers', 'Sports Shoes', 'Denim', 'T-Shirts', 'Sports Jerseys', 'Winter Jackets', 'Blazers'];

export function ProductForm() {
  const [msg, setMsg] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget, form = new FormData(el);
    try {
      setMsg('Uploading…');
      const file = form.get('file') as File;
      const res = await fetch('/api/imagekit-auth');
      if (!res.ok) throw new Error();
      const { url } = await upload({ ...(await res.json()), file, fileName: file.name });
      form.delete('file');
      form.set('image', url!);
      await addProduct(form);
      el.reset();
      setMsg('Product added');
    } catch { setMsg('Could not add the product. Check the fields and try again.'); }
  }
  const field = 'border rounded-lg p-2 w-full';
  return (
    <form onSubmit={submit} className="space-y-2">
      <h2 className="text-xl font-bold">Add product</h2>
      {['name', 'brand', 'material', 'description', 'sizes (comma separated)', 'price', 'stock'].map((label) => (
        <input key={label} name={label.split(' ')[0]} placeholder={label} aria-label={label} required className={field}
          type={label === 'price' || label === 'stock' ? 'number' : 'text'} min={0} />
      ))}
      <select name="category" aria-label="category" className={field}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
      <input type="file" name="file" accept="image/*" aria-label="photo" required />
      <button className="rounded-full border px-4 py-2">Add product</button>
      <p role="status">{msg}</p>
    </form>
  );
}
