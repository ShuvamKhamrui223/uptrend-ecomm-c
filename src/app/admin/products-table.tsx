import { getAllProducts } from "@/db/queries"

export default async function ProductsTable () {
  const products = await getAllProducts()
  return (
    <>
      <h2 className="text-xl font-bold">All products ({products.length})</h2>
      {!products.length && <p>No products yet.</p>}
      <ul className="space-y-2">
        {products.map((p) => (
          <li key={p.id} className="flex items-center gap-3 border rounded-xl p-3">
            <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm">
                ${p.price}, {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock (hidden from shop)'}
              </p>
              {p.stock > 0 && <a href={`/products/${p.slug}`} className="text-sm underline">View in shop</a>}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}


