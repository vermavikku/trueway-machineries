import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Trueway Machinery" },
      { name: "description", content: "Get in touch with Trueway Machinery. Call, WhatsApp, email or visit our manufacturing facility in Ahmedabad." },
      { property: "og:title", content: "Contact Trueway Machinery" },
      { property: "og:description", content: "Reach our sales and service teams across India." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Get In Touch" title="Let's talk about your production line" subtitle="Our team responds within 24 business hours." />

      <section className="container-x py-16 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold mb-6">Reach us directly</h2>
          <div className="space-y-4">
            {[
              { icon: Phone, label: "Call Sales", value: "+91 98765 43210", href: "tel:+919876543210", color: "bg-primary" },
              { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210", color: "bg-brand-green", external: true },
              { icon: Mail, label: "Email", value: "sales@truewaymachinery.com", href: "mailto:sales@truewaymachinery.com", color: "bg-brand-orange" },
              { icon: MapPin, label: "Headquarters", value: "Plot 42, Industrial Estate, Ahmedabad, Gujarat 380015", color: "bg-foreground" },
              { icon: Clock, label: "Business Hours", value: "Mon–Sat, 9:30 AM – 7:00 PM IST", color: "bg-steel" },
            ].map((c) => {
              const Wrap: any = c.href ? "a" : "div";
              return (
                <Wrap
                  key={c.label}
                  {...(c.href ? { href: c.href, target: c.external ? "_blank" : undefined, rel: c.external ? "noreferrer" : undefined } : {})}
                  className={`flex items-start gap-4 p-5 rounded-xl border border-border bg-card ${c.href ? "hover:shadow-card hover:border-primary transition cursor-pointer" : ""}`}
                >
                  <div className={`h-11 w-11 rounded-lg ${c.color} text-white flex items-center justify-center shrink-0`}>
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{c.label}</div>
                    <div className="mt-1 font-semibold text-foreground">{c.value}</div>
                  </div>
                </Wrap>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden border border-border shadow-card aspect-[16/10]">
            <iframe
              title="Trueway Machinery location"
              src="https://www.google.com/maps?q=Ahmedabad+Industrial+Estate&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Send an inquiry</h2>
          <QuoteForm />
        </div>
      </section>
    </Layout>
  );
}
