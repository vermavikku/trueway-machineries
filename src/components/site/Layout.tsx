import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingContact } from "./FloatingContact";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingContact />
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-surface border-b border-border">
      <div className="container-x py-14 md:py-20">
        {eyebrow && <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-3">{eyebrow}</p>}
        <h1 className="text-3xl md:text-5xl font-bold text-foreground max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
