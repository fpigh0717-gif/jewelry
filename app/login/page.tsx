import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Login"
};

export default function LoginPage() {
  return (
    <main className="container min-h-screen pt-32 pb-24">
      <div className="mb-10 text-center">
        <Badge>Private Client Access</Badge>
        <h1 className="mt-5 font-serif text-6xl md:text-8xl">Login</h1>
      </div>
      <LoginForm />
    </main>
  );
}
