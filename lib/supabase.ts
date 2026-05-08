import { createClient } from "@supabase/supabase-js";
import type { Order, Review } from "@/types";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""
);

export async function createOrder(order: Omit<Order, "id" | "date" | "status">) {
  return supabase.from("orders").insert({
    total: order.total,
    items: order.items,
    status: "Paid"
  });
}

export async function createReview(review: Omit<Review, "id">) {
  return supabase.from("reviews").insert(review);
}
