"use client";

import { useState } from "react";
import type React from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { auth } from "@/lib/firebase";

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      router.push("/");
    } catch {
      setError("Authentication failed. Check your Firebase settings and credentials.");
    }
  };

  return (
    <Card className="mx-auto max-w-md shadow-luxury">
      <CardHeader>
        <CardTitle>{mode === "login" ? "Client Login" : "Create Account"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={submit}>
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="email@lumiere.kr" required />
          <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" required />
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button className="w-full" type="submit">
            {mode === "login" ? "Login" : "Signup"}
          </Button>
        </form>
        <Button variant="link" className="mt-5" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
          {mode === "login" ? "Need an account?" : "Already have an account?"}
        </Button>
      </CardContent>
    </Card>
  );
}
