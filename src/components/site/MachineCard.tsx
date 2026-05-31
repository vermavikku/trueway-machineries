import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Machine } from "@/data/machines";

export function MachineCard({ m }: { m: Machine }) {
  return (
    <article className="group bg-card border border-border rounded-xl overflow-hidden shadow-card hover:shadow-elegant transition-all hover:-translate-y-1">
      <Link to="/machines/$slug" params={{ slug: m.slug }} className="block">
        <div className="aspect-[4/3] bg-surface overflow-hidden">
          <img
            src={m.image}
            alt={m.name}
            loading="lazy"
            width={1024}
            height={768}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-primary">{m.tagline}</p>
          <h3 className="mt-1.5 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {m.name}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{m.short}</p>
        </div>
      </Link>

      <div className="flex items-center gap-3 px-6 pb-6">
        <Link
          to="/machines/$slug"
          params={{ slug: m.slug }}
          className="inline-flex items-center gap-1 rounded-md border border-border px-3.5 py-1.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
        >
          View Details <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/quote"
          search={{ machine: m.slug }}
          className="inline-flex items-center rounded-md bg-primary/10 px-3.5 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
        >
          Get Quote
        </Link>
      </div>
    </article>
  );
}
