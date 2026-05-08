import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductDetail } from "@/components/product/product-detail";
import { ReviewCard } from "@/components/home/review-card";
import { ProductGrid } from "@/components/product/product-grid";
import { products, reviews } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  return { title: product?.name ?? "Product" };
}

export async function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);

  return (
    <main className="container min-h-screen pt-32 pb-24">
      <ProductDetail product={product} />
      <section className="mt-24">
        <h2 className="mb-6 font-serif text-5xl">Reviews</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.slice(0, 3).map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>
      <section className="mt-24">
        <h2 className="mb-6 font-serif text-5xl">Related pieces</h2>
        <ProductGrid products={related.length ? related : products.slice(0, 3)} />
      </section>
    </main>
  );
}
