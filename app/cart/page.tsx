"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";

export default function CartPage() {
  const { openCart } = useCart();

  useEffect(() => {
    openCart();
  }, [openCart]);

  return (
    <main className="container grid min-h-screen place-items-center pt-32 pb-24 text-center">
      <div>
        <h1 className="font-serif text-6xl">Your cart opens as a drawer.</h1>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          The cart is available globally so customers can review pieces without leaving the current page.
        </p>
        <Button asChild className="mt-8">
          <Link href="/checkout">Continue to checkout</Link>
        </Button>
      </div>
    </main>
  );
}
