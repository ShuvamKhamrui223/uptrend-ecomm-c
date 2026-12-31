import type { products, orders, orderItems } from '@/db/schema';
import type { Product } from './store';

export type ProductRow = Omit<typeof products.$inferSelect, 'data'> & { data: Product };
export type OrderRow = typeof orders.$inferSelect;
// The generated name may be orderItems; match what's in schema.ts
export type OrderItemRow = typeof orderItems.$inferSelect;