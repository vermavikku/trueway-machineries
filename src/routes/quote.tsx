import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { QuoteForm } from "@/components/site/QuoteForm";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";

const search = z.object({ machine: z.string().optional() });

export const Route = createFileRoute("/quote")({
  validateSearch: (s) => search.parse(s),
  head: () => ({
    meta: [
      { title: "Get a Quote — Trueway Machinery" },
      { name: "description", content: "Request a customized quote for industrial laser cutting machines. Response within 24 hours." },
      { property: "og:title", content: "Request a Quote" },
      { property: "og:description", content: "Get a tailored quote from Trueway Machinery in under 24 hours." },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const { machine } = Route.useSearch();
  return (
    <Layout>
      <PageHeader eyebrow="Get Quote" title="Request your customized quote" subtitle="Tell us about your production needs and we'll send a tailored proposal within 24 hours." />
      <section className="container-x py-16 grid lg:grid-cols-[1fr_400px] gap-10">
        <QuoteForm defaultMachine={machine} />
        <aside className="space-y-4">
          <div className="bg-foreground text-white rounded-2xl p-6">
            <h3 className="font-bold text-lg">What you get</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              {[
                "Personalized machine configuration",
                "Transparent pricing & EMI options",
                "Installation & training plan",
                "Warranty & service coverage details",
                "ROI projection for your application",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-green mt-0.5 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface border border-border rounded-2xl p-6">
            <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Prefer to talk?</div>
            <a href="tel:+919876543210" className="mt-2 block text-xl font-bold text-primary">+91 98765 43210</a>
            <a href="mailto:sales@truewaymachinery.com" className="mt-1 block text-sm text-muted-foreground hover:text-foreground">sales@truewaymachinery.com</a>
          </div>
        </aside>
      </section>
    </Layout>
  );
}
