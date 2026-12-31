import { pgTable, unique, check, serial, text, integer, timestamp, foreignKey, jsonb } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const orders = pgTable("orders", {
	id: serial().primaryKey().notNull(),
	code: text().notNull(),
	userId: text("user_id").notNull(),
	customerName: text("customer_name").notNull(),
	total: integer().notNull(),
	status: text().default('pending').notNull(),
	expiresAt: timestamp("expires_at", { withTimezone: true, mode: 'string' }).default(sql`(now() + '24:00:00'::interval)`).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow(),
}, (table) => [
	unique("orders_code_key").on(table.code),
	check("orders_status_check", sql`status = ANY (ARRAY['pending'::text, 'collected'::text, 'cancelled'::text, 'expired'::text])`),
]);

export const orderItems = pgTable("order_items", {
	orderId: integer("order_id"),
	productId: text("product_id"),
	name: text().notNull(),
	size: text().notNull(),
	price: integer().notNull(),
	qty: integer().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.orderId],
			foreignColumns: [orders.id],
			name: "order_items_order_id_fkey"
		}),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [products.id],
			name: "order_items_product_id_fkey"
		}),
	check("order_items_qty_check", sql`qty > 0`),
]);

export const products = pgTable("products", {
	id: text().primaryKey().notNull(),
	slug: text().notNull(),
	price: integer().notNull(),
	stock: integer().notNull(),
	data: jsonb().notNull(),
}, (table) => [
	unique("products_slug_key").on(table.slug),
	check("products_price_check", sql`price >= 0`),
	check("products_stock_check", sql`stock >= 0`),
]);
