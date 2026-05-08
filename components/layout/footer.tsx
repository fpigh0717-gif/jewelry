import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl tracking-[0.24em]">LUMIÈRE</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
            Quiet luxury jewelry for the modern collector. Designed in Seoul, shaped by light, finished by hand.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-muted-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Concierge</p>
          <Link href="/products">Collections</Link>
          <Link href="/checkout">Checkout</Link>
          <Link href="/orders">Order history</Link>
        </div>
        <div className="grid gap-3 text-sm text-muted-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Atelier</p>
          <Link href="#">Sustainability</Link>
          <Link href="#">Privacy</Link>
          <Link href="#">Contact</Link>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs uppercase tracking-[0.22em] text-muted-foreground">
        © 2026 LUMIÈRE. The absence of noise.
      </div>
    </footer>
  );
}
