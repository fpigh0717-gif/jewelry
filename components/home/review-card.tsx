import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Review } from "@/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex gap-1 text-gold-300">
          {Array.from({ length: review.rating }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <p className="leading-7 text-muted-foreground">“{review.body}”</p>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em]">{review.author}</p>
      </CardContent>
    </Card>
  );
}
