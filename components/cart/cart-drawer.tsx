"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import { formatKRW } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, removeItem, updateQuantity } = useCart();

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col bg-background shadow-luxury"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Your Collection</p>
                <h2 className="font-serif text-3xl">Shopping Cart</h2>
              </div>
              <Button variant="ghost" size="icon" onClick={closeCart} aria-label="Close cart">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-auto p-6">
              {items.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <p className="font-serif text-2xl">Your cart is quiet.</p>
                    <p className="mt-2 text-sm text-muted-foreground">Add a signature piece to begin the curation.</p>
                    <Button asChild className="mt-6" onClick={closeCart}>
                      <Link href="/products">Explore Collections</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <div key={item.product.id} className="grid grid-cols-[88px_1fr] gap-4 rounded-3xl border bg-card p-3">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="88px" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex justify-between gap-2">
                          <div>
                            <p className="truncate font-medium">{item.product.name}</p>
                            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{item.product.category}</p>
                          </div>
                          <button className="text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.product.id)}>
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-5 flex items-center justify-between">
                          <div className="flex items-center rounded-full border">
                            <button className="p-2" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                            <button className="p-2" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="font-medium">{formatKRW(item.product.price * item.quantity)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="border-t p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Subtotal</span>
                <span className="font-serif text-3xl">{formatKRW(subtotal)}</span>
              </div>
              <Button asChild size="lg" className="w-full" onClick={closeCart} disabled={items.length === 0}>
                <Link href="/checkout">Move to Payment</Link>
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
