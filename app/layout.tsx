import type { Metadata } from "next";
import type React from "react";
import { AppProviders } from "@/components/layout/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LUMIÈRE | Luxury Jewelry Commerce",
    template: "%s | LUMIÈRE"
  },
  description: "Premium luxury jewelry ecommerce experience with curated collections, AI recommendations, and secure checkout.",
  openGraph: {
    title: "LUMIÈRE",
    description: "The quiet architecture of light.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="font-sans">
        <AppProviders>
          <Navbar />
          {children}
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
