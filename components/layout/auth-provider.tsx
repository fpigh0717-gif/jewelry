"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type React from "react";

export type LocalUser = {
  email: string;
  displayName?: string;
};

type AuthContextValue = {
  user: LocalUser | null;
  loading: boolean;
  isAdmin: boolean;
  login: (email: string) => void;
  signup: (email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = window.localStorage.getItem("lumiere-user");
    if (stored) {
      setUser(JSON.parse(stored) as LocalUser);
    }
    setLoading(false);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      isAdmin: Boolean(user?.email?.endsWith("@lumiere.admin")),
      login: (email) => {
        const nextUser = { email, displayName: email.split("@")[0] };
        window.localStorage.setItem("lumiere-user", JSON.stringify(nextUser));
        setUser(nextUser);
      },
      signup: (email) => {
        const nextUser = { email, displayName: email.split("@")[0] };
        window.localStorage.setItem("lumiere-user", JSON.stringify(nextUser));
        setUser(nextUser);
      },
      logout: () => {
        window.localStorage.removeItem("lumiere-user");
        setUser(null);
      }
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
