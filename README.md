# LUMIÈRE Commerce

Luxury jewelry ecommerce storefront built with Next.js App Router, React, TypeScript, TailwindCSS, shadcn-style UI components, Framer Motion, Firebase, Supabase, and Lucide icons.

## Pages

- `/` Home campaign, best sellers, categories, AI recommendation, reviews
- `/products` Product list with search, filters, sorting
- `/products/[id]` Product gallery, editable price, stock, rating, cart action
- `/cart` Global slide cart drawer entry
- `/checkout` Shipping form, order summary, TossPay and KakaoPay integration structure
- `/login` Firebase email login/signup
- `/wishlist` Saved pieces placeholder
- `/orders` Order history
- `/admin` Protected dashboard for product, inventory, customer, order, and analytics management

## Environment

Copy `.env.example` to `.env.local` and add your keys.

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Firebase Setup

Create a Firebase project, enable Email/Password Authentication, then create a `products` Firestore collection. Product documents should match `types/Product`.

Admin access is treated as protected when the signed-in email ends with `@lumiere.admin`; replace this with custom claims before production.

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
  firebase_uid text unique,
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
