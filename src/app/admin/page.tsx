import { notFound } from 'next/navigation';
import { db, isAdmin, release } from '@/lib/db';
import { finishOrder } from './actions';
import { ProductForm } from './ProductForm';
import ProductsTable from './products-table';
import { Suspense } from 'react';
import Preloader from '@/components/preloader';
import OrdersTable from './orders-table';

export default async function Admin() {
  if (!(await isAdmin())) notFound();
  await release('expired');


  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      
      <Suspense fallback={<Preloader/>}>
        <OrdersTable/>
      </Suspense>
      <ProductForm />
      <Suspense fallback={<Preloader/>}>
      <ProductsTable/>
      </Suspense>
    </div>
  );
}
