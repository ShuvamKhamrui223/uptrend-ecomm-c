import { getPendingOrders } from '@/db/queries'
import React from 'react'
import { finishOrder } from './actions'

export default async function OrdersTable() {
  const orders = await getPendingOrders()
  return (
    <>
      <h1 className="text-2xl font-bold">Waiting for pickup</h1>
      <p className="text-sm">Use your browser’s find to look up the customer’s code.</p>
      {orders.map((o) => (
        <form key={o.code} action={finishOrder} className="border rounded-xl p-4">
          <input type="hidden" name="code" value={o.code} />
          <p className="font-mono text-xl">{o.code}</p>
          <p>{o.customer_name}: {o.items}. Collect ${o.total}</p>
          <button name="action" value="collect" className="rounded-full border px-4 py-1 mr-2">Paid and collected</button>
          <button name="action" value="cancel" className="underline">Cancel order</button>
        </form>
      ))}
    </>
  )
}

