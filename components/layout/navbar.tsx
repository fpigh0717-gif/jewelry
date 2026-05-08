"use client";

import Link from "next/link";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, UserRound } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import { useAuth } from "@/components/layout/auth-provider";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/products", label: "Collections" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/orders", label: "Orders" },
  { href: "/admin", label: "Admin" }
];

export function Navbar() {
  const { openCart, count } = useCart();
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b bg-background/82 backdrop-blur-2xl">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-serif text-2xl tracking-[0.28em]">
            LUMIÈRE
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-gold-500"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/products" aria-label="Search products">
              <Search className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/wishlist" aria-label="Open wishlist">
              <Heart className="h-5 w-5" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/login" aria-label="Account">
              <UserRound className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" onClick={openCart} aria-label="Open cart" className="relative">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 ? (
              <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold-300 px-1 text-[10px] text-black">
                {count}
              </span>
            ) : null}
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen((value) => !value)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
      <div className={cn("container grid gap-4 overflow-hidden transition-all md:hidden", mobileOpen ? "max-h-80 pb-5" : "max-h-0")}>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="text-sm uppercase tracking-[0.18em]" onClick={() => setMobileOpen(false)}>
            {item.label}
          </Link>
        ))}
        {user ? (
          <button className="text-left text-sm uppercase tracking-[0.18em] text-muted-foreground" onClick={() => void logout()}>
            Logout
          </button>
        ) : null}
      </div>
    </header>
  );
}
