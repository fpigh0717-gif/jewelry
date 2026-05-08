"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useCart } from "@/components/cart/cart-provider";
import { formatKRW } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addItem } = useCart();
  const { toast } = useToast();

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className="group overflow-hidden rounded-3xl border bg-card shadow-sm transition-shadow hover:shadow-luxury"
    >
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 flex gap-2">
            {product.isNew ? <Badge>New</Badge> : null}
            {product.isBestSeller ? <Badge>Best</Badge> : null}
          </div>
          <Button className="absolute right-4 top-4 bg-background/80 backdrop-blur" variant="ghost" size="icon" aria-label="Add wishlist">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">{product.category}</p>
          <Link href={`/products/${product.id}`}>
            <h3 className="mt-2 font-serif text-2xl">{product.name}</h3>
          </Link>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Star className="h-4 w-4 fill-gold-300 text-gold-300" />
            {product.rating} ({product.reviewCount})
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="font-medium">{formatKRW(product.price)}</p>
          <Button
            size="sm"
            onClick={() => {
              addItem(product);
              toast({ title: "Added to cart", description: product.name });
            }}
          >
            <ShoppingBag className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
