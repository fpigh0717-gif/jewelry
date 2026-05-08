import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Admin Dashboard"
};

export default function AdminPage() {
  return (
    <main className="container min-h-screen pt-32 pb-24">
      <div className="mb-10">
        <Badge>Internal Management</Badge>
        <h1 className="mt-5 font-serif text-6xl md:text-8xl">Admin dashboard</h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Manage products, inventory, customers, orders, and analytics from a protected Firebase-authenticated surface.
        </p>
      </div>
      <AdminDashboard />
    </main>
  );
}
