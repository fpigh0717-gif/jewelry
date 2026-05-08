import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { products } from "@/lib/products";
import { formatKRW } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MotionSection } from "@/components/layout/motion-section";

export function RecommendationSection() {
  const picks = [products[0], products[3], products[4]];

  return (
    <MotionSection className="container py-20">
      <div className="luxury-gradient overflow-hidden rounded-3xl border shadow-luxury">
        <div className="grid gap-8 p-6 md:grid-cols-[0.8fr_1.2fr] md:p-10 lg:p-14">
          <div className="flex flex-col justify-between">
            <div>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-black text-gold-300 dark:bg-white dark:text-black">
                <Sparkles className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-500">LUMIÈRE Intelligence</p>
              <h2 className="mt-4 font-serif text-4xl md:text-6xl">Recommended for You</h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                A styling concept tuned for soft contrast, luminous metals, and heirloom silhouettes. Connect this section
                to your AI model or rules engine when personalization data is ready.
              </p>
            </div>
            <Button asChild variant="gold" className="mt-8 w-fit">
              <Link href="/products">Refine My Curation</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {picks.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} className="group rounded-3xl bg-background/80 p-3 shadow-sm backdrop-blur">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-4 font-serif text-xl">{product.name}</p>
                <p className="text-sm text-muted-foreground">{formatKRW(product.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
