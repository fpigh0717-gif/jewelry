"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/product-grid";
import { categories } from "@/lib/products";
import type { Product } from "@/types";

export function ProductControls({ products, initialCategory = "All" }: { products: Product[]; initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    const result = products
      .filter((product) => category === "All" || product.category === category)
      .filter((product) => product.name.toLowerCase().includes(query.toLowerCase()));

    return result.sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return Number(b.isBestSeller) - Number(a.isBestSeller);
    });
  }, [products, category, query, sort]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-3xl border bg-card p-4 shadow-sm md:grid-cols-[1fr_180px_180px]">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search rings, pearl, gold..." className="pl-11" />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All</SelectItem>
            {categories.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger>
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="rating">Top rated</SelectItem>
            <SelectItem value="price-low">Price low</SelectItem>
            <SelectItem value="price-high">Price high</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-wrap gap-2">
        {["All", ...categories].map((item) => (
          <Button key={item} variant={category === item ? "default" : "outline"} size="sm" onClick={() => setCategory(item)}>
            {item}
          </Button>
        ))}
      </div>
      <ProductGrid products={filtered} />
    </div>
  );
}
