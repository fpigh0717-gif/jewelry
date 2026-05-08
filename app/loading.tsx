import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="container min-h-screen pt-32">
      <Skeleton className="h-14 w-72" />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Skeleton className="h-96" />
        <Skeleton className="h-96" />
        <Skeleton className="h-96" />
      </div>
    </main>
  );
}
