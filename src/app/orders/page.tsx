import { auth } from '@clerk/nextjs/server';
import { db, release } from '@/lib/db';
import { Suspense } from 'react';
import { getMyOrders } from '@/db/queries';
export default async function Orders() {
  const { userId } = await auth.protect();
  await release('expired');

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">My orders</h1>
      <Suspense>
        <CustomerOrderTable />



      </Suspense>
    </div>
  );
}
async function CustomerOrderTable() {
  const orders = await getMyOrders()


  if (orders.length === 0) { return <p>No orders yet. Add items to your bag to get a pickup code.</p> }

  else {
    return orders.map((o) => (
      <div key={o.code} className="border rounded-xl p-4">
        <p className="font-mono text-3xl font-semibold">{o.code}</p>
        <p>${o.total}, {o.status}</p>
        {o.status === 'pending' && <p className="text-sm">Show this code and pay at 418 Mercer St before {new Date(o.expires_at).toLocaleString('en-US', { timeZone: process.env.STORE_TIMEZONE ?? 'UTC', timeZoneName: 'short' })}.</p>}
      </div>
    ))
  }
}