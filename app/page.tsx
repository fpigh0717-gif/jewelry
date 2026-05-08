import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HeroBanner } from "@/components/home/hero-banner";
import { RecommendationSection } from "@/components/home/recommendation-section";
import { ReviewCard } from "@/components/home/review-card";
import { MotionSection } from "@/components/layout/motion-section";
import { ProductGrid } from "@/components/product/product-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories, products, reviews } from "@/lib/products";

export default function HomePage() {
  const bestSellers = products.filter((product) => product.isBestSeller);

  return (
    <main>
      <HeroBanner />
      <MotionSection className="border-y bg-primary py-6 text-primary-foreground">
        <div className="container flex flex-col items-center justify-center gap-3 text-center md:flex-row md:gap-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">Limited curation event</span>
          <span className="font-serif text-3xl">30% off your inaugural piece</span>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">Code: SILENCE2026</span>
        </div>
      </MotionSection>
      <MotionSection className="container py-20">
        <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge>Best Collection</Badge>
            <h2 className="mt-4 font-serif text-5xl md:text-7xl">Best sellers</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/products">
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <ProductGrid products={bestSellers} />
      </MotionSection>
      <RecommendationSection />
      <MotionSection className="container py-20">
        <div className="mb-9">
          <Badge>Categories</Badge>
          <h2 className="mt-4 font-serif text-5xl md:text-7xl">Shop by silhouette</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category, index) => (
            <Link key={category} href={`/products?category=${category}`} className="group relative aspect-[4/5] overflow-hidden rounded-3xl border bg-muted">
              <Image src={products[index % products.length].images[0]} alt={category} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <p className="absolute bottom-5 left-5 font-serif text-3xl text-white">{category}</p>
            </Link>
          ))}
        </div>
      </MotionSection>
      <MotionSection className="container pb-24">
        <div className="mb-9 text-center">
          <Badge>Client Notes</Badge>
          <h2 className="mt-4 font-serif text-5xl md:text-7xl">Reviews</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </MotionSection>
    </main>
  );
}
