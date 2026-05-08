"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, Minus, Plus, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useCart } from "@/components/cart/cart-provider";
import { formatKRW } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [editablePrice, setEditablePrice] = useState(product.price);
  const { addItem } = useCart();
  const { toast } = useToast();

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted shadow-luxury">
          <Image src={activeImage} alt={product.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
        </div>
        <div className="grid grid-cols-4 gap-3">
          {product.images.map((image) => (
            <button
              key={image}
              className="relative aspect-square overflow-hidden rounded-2xl border bg-muted"
              onClick={() => setActiveImage(image)}
              aria-label={`View ${product.name} image`}
            >
              <Image src={image} alt={product.name} fill className="object-cover" sizes="160px" />
            </button>
          ))}
        </div>
      </div>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Badge>{product.category}</Badge>
        <h1 className="mt-5 font-serif text-5xl leading-tight md:text-7xl">{product.name}</h1>
        <div className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
          <Star className="h-5 w-5 fill-gold-300 text-gold-300" />
          {product.rating} rating · {product.reviewCount} reviews · {product.stock} in stock
        </div>
        <p className="mt-7 text-lg leading-8 text-muted-foreground">{product.description}</p>
        <div className="mt-8 rounded-3xl border bg-card p-5">
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Editable price field</label>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
            <Input
              type="number"
              value={editablePrice}
              onChange={(event) => setEditablePrice(Number(event.target.value))}
              aria-label="Editable product price"
            />
            <p className="self-center font-serif text-3xl">{formatKRW(editablePrice || product.price)}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {product.materials.map((material) => (
            <span key={material} className="rounded-full border px-4 py-2 text-sm text-muted-foreground">
              {material}
            </span>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-4">
          <div className="flex items-center rounded-full border">
            <button className="p-3" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center">{quantity}</span>
            <button className="p-3" onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}>
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <Button
            size="lg"
            className="flex-1"
            onClick={() => {
              addItem({ ...product, price: editablePrice || product.price }, quantity);
              toast({ title: "Added to cart", description: `${product.name} × ${quantity}` });
            }}
          >
            Add to Cart
          </Button>
          <Button variant="outline" size="icon" aria-label="Add to wishlist">
            <Heart className="h-5 w-5" />
          </Button>
        </div>
        <div className="mt-8 flex items-start gap-3 rounded-3xl bg-secondary p-5 text-sm text-muted-foreground">
          <ShieldCheck className="mt-1 h-5 w-5 text-gold-500" />
          Secure checkout, insured shipping, and concierge support for every order.
        </div>
      </div>
    </div>
  );
}
