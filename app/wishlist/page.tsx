import type { Metadata } from "next";
import { ProductGrid } from "@/components/product/product-grid";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Wishlist"
};

export default function WishlistPage() {
  return (
    <main className="container min-h-screen pt-32 pb-24">
      <div className="mb-10">
        <Badge>Saved Pieces</Badge>
        <h1 className="mt-5 font-serif text-6xl md:text-8xl">Wishlist</h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          A curated placeholder wishlist. Connect this page to Firebase user profiles or Supabase users for persistent saves.
        </p>
      </div>
      <ProductGrid products={products.slice(0, 3)} />
    </main>
  );
}
