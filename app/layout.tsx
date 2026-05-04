import "./globals.css";
import { DesignProvider } from "@/components/sqyid-system/DesignProvider";
import type { ReactNode } from "react";
import { siteBrief } from "@/lib/site-brief";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SQYID",
  description: "Drive qualified product signups and demo requests from enterprise prospects"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-sqyid-bg font-body text-sqyid-primary antialiased">
        <DesignProvider brief={siteBrief}>
          <header className="sticky top-0 z-40 border-b border-sqyid-border bg-sqyid-bg/90 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
              <a href="/" className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm">
                <span className="font-display text-xl font-semibold text-sqyid-primary">SQYID</span>
              </a>
              <nav className="hidden md:flex items-center gap-6">
          <a href="/" className="text-sm text-sqyid-secondary hover:text-sqyid-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">Home</a>
          <a href="/platform" className="text-sm text-sqyid-secondary hover:text-sqyid-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">Platform</a>
          <a href="/procurement" className="text-sm text-sqyid-secondary hover:text-sqyid-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">For Procurement Teams</a>
          <a href="/pricing" className="text-sm text-sqyid-secondary hover:text-sqyid-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">Pricing</a>
          </nav>
            </div>
          </header>
          {children}
        </DesignProvider>
      </body>
    </html>
  );
}
