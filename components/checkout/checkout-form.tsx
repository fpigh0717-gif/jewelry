"use client";

import { useSearchParams } from "next/navigation";
import { CheckCircle2, CreditCard, Truck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useCart } from "@/components/cart/cart-provider";
import { formatKRW } from "@/lib/utils";
import { requestKakaoPay } from "@/lib/kakaopay";
import { requestTossPayment } from "@/lib/toss";

export function CheckoutForm() {
  const { items, subtotal, clearCart } = useCart();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const payment = searchParams.get("payment");
  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const requestPayment = async (provider: "toss" | "kakao") => {
    const orderId = `LM-${Date.now()}`;
    if (provider === "toss") {
      await requestTossPayment({
        orderId,
        amount: total,
        orderName: items.map((item) => item.product.name).join(", "),
        customerEmail: "client@lumiere.kr"
      });
    } else {
      await requestKakaoPay({
        orderId,
        amount: total,
        itemName: items[0]?.product.name ?? "LUMIERE order",
        quantity: items.reduce((sum, item) => sum + item.quantity, 0)
      });
    }
    window.history.replaceState(null, "", "/checkout?payment=success");
    clearCart();
    toast({ title: "Payment flow prepared", description: `${provider === "toss" ? "TossPay" : "KakaoPay"} success state opened.` });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <CardHeader>
          <CardTitle>Shipping Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {payment === "success" ? (
            <div className="rounded-3xl border border-gold-300/50 bg-gold-50 p-5 text-black">
              <CheckCircle2 className="mb-3 h-6 w-6" />
              Payment success. Your order is now being prepared by the atelier.
            </div>
          ) : null}
          {payment === "fail" ? (
            <div className="rounded-3xl border border-destructive/40 bg-destructive/10 p-5 text-destructive">
              <XCircle className="mb-3 h-6 w-6" />
              Payment failed. Please confirm your details and try again.
            </div>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <Input placeholder="First name" />
            <Input placeholder="Last name" />
          </div>
          <Input type="email" placeholder="Email" />
          <Input placeholder="Phone" />
          <Input placeholder="Address" />
          <div className="grid gap-4 sm:grid-cols-3">
            <Input placeholder="City" />
            <Input placeholder="Postal code" />
            <Input placeholder="Country" defaultValue="Korea" />
          </div>
          <Textarea placeholder="Gift note or delivery instruction" />
        </CardContent>
      </Card>
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {items.length === 0 ? (
              <p className="text-muted-foreground">Your cart is empty. Add a piece before checkout.</p>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="flex justify-between gap-4 text-sm">
                  <span>
                    {item.product.name} × {item.quantity}
                  </span>
                  <span>{formatKRW(item.product.price * item.quantity)}</span>
                </div>
              ))
            )}
            <div className="border-t pt-5">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Shipping</span>
                <span>Insured complimentary</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">Total</span>
                <span className="font-serif text-4xl">{formatKRW(total)}</span>
              </div>
            </div>
            <div className="grid gap-3">
              <Button disabled={items.length === 0} onClick={() => void requestPayment("toss")}>
                <CreditCard className="h-4 w-4" />
                TossPay
              </Button>
              <Button disabled={items.length === 0} variant="gold" onClick={() => void requestPayment("kakao")}>
                <Truck className="h-4 w-4" />
                KakaoPay
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
