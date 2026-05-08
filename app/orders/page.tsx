import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockOrders } from "@/lib/products";
import { formatKRW } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Order History"
};

export default function OrdersPage() {
  return (
    <main className="container min-h-screen pt-32 pb-24">
      <div className="mb-10">
        <Badge>Client Archive</Badge>
        <h1 className="mt-5 font-serif text-6xl md:text-8xl">Order history</h1>
      </div>
      <div className="space-y-5">
        {mockOrders.map((order) => (
          <Card key={order.id}>
            <CardContent className="grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{order.id}</p>
                <h2 className="mt-2 font-serif text-3xl">{order.status}</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {order.date} · {order.items.map((item) => `${item.product.name} × ${item.quantity}`).join(", ")}
                </p>
              </div>
              <p className="font-serif text-4xl">{formatKRW(order.total)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
