create table if not exists products (id text primary key, slug text unique not null,
  price int not null check (price >= 0), stock int not null check (stock >= 0), data jsonb not null);
create table if not exists orders (id serial primary key, code text unique not null, user_id text not null,
  customer_name text not null, total int not null, status text not null default 'pending'
  check (status in ('pending','collected','cancelled','expired')),
  expires_at timestamptz not null default now() + interval '24 hours', created_at timestamptz default now());
create table if not exists order_items (order_id int references orders(id), product_id text references products(id),
  name text not null, size text not null, price int not null, qty int not null check (qty > 0));
