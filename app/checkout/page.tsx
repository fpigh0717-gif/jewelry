import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Checkout"
};

export default function CheckoutPage() {
  return (
    <main className="container min-h-screen pt-32 pb-24">
      <div className="mb-10">
        <Badge>Secure Payment</Badge>
        <h1 className="mt-5 font-serif text-6xl md:text-8xl">Checkout</h1>
      </div>
      <Suspense fallback={<Skeleton className="h-[520px]" />}>
        <CheckoutForm />
      </Suspense>
    </main>
  );
}
