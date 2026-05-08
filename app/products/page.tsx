import type { Metadata } from "next";
import { ProductControls } from "@/components/product/product-controls";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections"
};

type ProductsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;

  return (
    <main className="container min-h-screen pt-32 pb-24">
      <div className="mb-10 max-w-3xl">
        <Badge>Collections</Badge>
        <h1 className="mt-5 font-serif text-6xl leading-tight md:text-8xl">Fine jewelry, curated with restraint.</h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Search, sort, and filter by category. Products currently use local mock data and can be moved to Supabase when needed.
        </p>
      </div>
      <ProductControls products={products} initialCategory={category ?? "All"} />
    </main>
  );
}
