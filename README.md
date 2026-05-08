# LUMIÈRE Commerce

Luxury jewelry ecommerce storefront built with Next.js App Router, React, TypeScript, TailwindCSS, shadcn-style UI components, Framer Motion, Supabase, and Lucide icons.

## Pages

- `/` Home campaign, best sellers, categories, AI recommendation, reviews
- `/products` Product list with search, filters, sorting
- `/products/[id]` Product gallery, editable price, stock, rating, cart action
- `/cart` Global slide cart drawer entry
- `/checkout` Shipping form, order summary, TossPay and KakaoPay integration structure
- `/login` Local email login/signup mock flow
- `/wishlist` Saved pieces placeholder
- `/orders` Order history
- `/admin` Protected dashboard for product, inventory, customer, order, and analytics management

## Environment

Copy `.env.example` to `.env.local` and add your keys.

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Auth

Authentication is currently a local mock flow persisted in `localStorage`, so no external auth setup is required. Admin access is treated as protected when the signed-in email ends with `@lumiere.admin`; replace this with your real auth provider when production accounts are ready.

## Supabase Setup

Suggested tables:

```sql
create table orders (
  id uuid primary key default gen_random_uuid(),
  total numeric not null,
  items jsonb not null,
  status text not null default 'Paid',
  created_at timestamptz default now()
);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null,
  author text not null,
  rating int not null,
  body text not null,
  created_at timestamptz default now()
);

create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  created_at timestamptz default now()
);
```

## Run

```bash
npm install
npm run dev
```

The project is prepared for Vercel deployment. Add the same environment variables in Vercel before building.
