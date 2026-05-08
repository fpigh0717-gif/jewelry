import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroBanner() {
  return (
    <section className="relative min-h-[92svh] overflow-hidden pt-20">
      <Image
        src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=2200&q=90"
        alt="LUMIERE luxury jewelry campaign"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
      <div className="container relative z-10 flex min-h-[92svh] items-end pb-16">
        <div className="max-w-4xl">
          <Badge className="mb-5">New 2026 Collection</Badge>
          <h1 className="font-serif text-6xl leading-[0.96] tracking-normal md:text-8xl lg:text-9xl">
            The quiet architecture of light.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
            Fine jewelry for modern collectors, crafted with measured restraint, rare materials, and cinematic calm.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/products">
                Explore the Series
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/products?category=Ring">Discover Rings</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
