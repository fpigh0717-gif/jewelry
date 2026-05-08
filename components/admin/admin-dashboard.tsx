"use client";

import Image from "next/image";
import type React from "react";
import { useState } from "react";
import { BarChart3, Boxes, PackagePlus, ShoppingCart, Trash2, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/components/layout/auth-provider";
import { products as initialProducts } from "@/lib/products";
import { formatKRW } from "@/lib/utils";
import type { Product } from "@/types";

const stats = [
  { label: "Active pieces", value: "124", icon: Boxes },
  { label: "Waitlist entries", value: "842", icon: UsersRound },
  { label: "Open orders", value: "38", icon: ShoppingCart },
  { label: "Revenue", value: "₩82.4M", icon: BarChart3 }
];

export function AdminDashboard() {
  const { user, loading, isAdmin } = useAuth();
  const [items, setItems] = useState<Product[]>(initialProducts);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const addProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextProduct: Product = {
      id: name.toLowerCase().replace(/\s+/g, "-") || `piece-${Date.now()}`,
      name,
      price: Number(price),
      category: "Ring",
      description: "A newly registered atelier piece awaiting editorial description.",
      images: [image || initialProducts[0].images[0]],
      rating: 0,
      reviewCount: 0,
      stock: 1,
      materials: ["18K Gold"]
    };
    setItems((current) => [nextProduct, ...current]);
    setName("");
    setPrice("");
    setImage("");
  };

  if (loading) {
    return <div className="rounded-3xl border bg-card p-8">Checking admin session...</div>;
  }

  if (!user || !isAdmin) {
    return (
      <Card className="mx-auto max-w-xl text-center shadow-luxury">
        <CardHeader>
          <CardTitle>Protected Admin Route</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>Login with an email ending in @lumiere.admin to manage products, orders, inventory, and analytics.</p>
          <Button asChild>
            <a href="/login">Go to Login</a>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <aside className="rounded-3xl border bg-card p-5 lg:sticky lg:top-28 lg:self-start">
        <p className="font-serif text-3xl">Atelier Admin</p>
        <nav className="mt-6 grid gap-2 text-sm text-muted-foreground">
          {["Products", "Inventory", "Orders", "Customers", "Analytics"].map((item) => (
            <a key={item} className="rounded-2xl px-4 py-3 hover:bg-secondary" href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
      </aside>
      <div className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <stat.icon className="mb-6 h-5 w-5 text-gold-500" />
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
                <p className="mt-2 font-serif text-4xl">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-8 xl:grid-cols-[0.85fr_1.15fr]">
          <Card id="products">
            <CardHeader>
              <CardTitle>Add Product</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={addProduct}>
                <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Product name" required />
                <Input value={price} onChange={(event) => setPrice(event.target.value)} placeholder="Price in KRW" type="number" required />
                <Input value={image} onChange={(event) => setImage(event.target.value)} placeholder="Image URL" />
                <Input type="file" accept="image/*" aria-label="Upload product image" />
                <Textarea placeholder="Description, materials, and styling notes" />
                <Button type="submit" className="w-full">
                  <PackagePlus className="h-4 w-4" />
                  Add to Collection
                </Button>
              </form>
            </CardContent>
          </Card>
          <Card id="inventory">
            <CardHeader>
              <CardTitle>Inventory Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.slice(0, 6).map((product) => (
                <div key={product.id} className="grid grid-cols-[64px_1fr_auto] items-center gap-4 rounded-3xl border p-3">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                    <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatKRW(product.price)} · Stock {product.stock}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setItems((current) => current.filter((item) => item.id !== product.id))}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
