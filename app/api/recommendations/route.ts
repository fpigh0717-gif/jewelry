import { NextResponse } from "next/server";
import { products } from "@/lib/products";

export function GET() {
  return NextResponse.json({
    strategy: "mock-luxury-style-profile",
    products: [products[0], products[3], products[4]]
  });
}
