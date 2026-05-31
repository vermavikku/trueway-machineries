import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import gal1 from "@/assets/gallery-1.jpg";
import gal3 from "@/assets/gallery-3.jpg";
import { Target, Eye, Award, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Trueway Machinery — Industrial Laser Manufacturer" },
      { name: "description", content: "15+ years engineering industrial laser cutting systems. Our mission, vision and the team behind India's most trusted laser machines." },
      { property: "og:title", content: "About Trueway Machinery" },
      { property: "og:description", content: "Manufacturer of next-generation industrial laser cutting systems, made in India." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Our Story"
        title="Engineering precision since 2009"
        subtitle="Trueway Machinery is an Indian manufacturer of industrial laser cutting systems serving 600+ clients across 140+ cities."
      />

      <section className="container-x py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">Built by engineers. Trusted by manufacturers.</h2>
          <p className="mt-4 text-muted-foreground">
            From our 80,000 sq.ft. manufacturing facility in Ahmedabad, we design, assemble and test every laser system to international standards. Every component — from the granite bed to the cutting head — is selected for performance and longevity.
          </p>
          <p className="mt-3 text-muted-foreground">
            We believe Indian manufacturers deserve world-class machinery at fair prices, backed by responsive service. That belief drives everything we build.
          </p>
        </div>
        <img src={gal1} alt="Trueway manufacturing facility" width={1024} height={1024} loading="lazy" className="rounded-2xl shadow-card w-full" />
      </section>

      <section className="bg-surface border-y border-border py-16">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {[
            { icon: Target, title: "Our Mission", text: "To empower Indian manufacturing with world-class laser technology that is affordable, reliable and locally supported." },
            { icon: Eye, title: "Our Vision", text: "To be Asia's most trusted name in industrial laser cutting systems by 2030." },
            { icon: Award, title: "Our Strength", text: "An in-house R&D team, vertical integration and a service network spanning all major Indian industrial hubs." },
          ].map((c) => (
            <div key={c.title} className="bg-card border border-border rounded-2xl p-7">
              <c.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-16 grid lg:grid-cols-2 gap-10 items-center">
        <img src={gal3} alt="Trueway engineer at work" width={1024} height={1280} loading="lazy" className="rounded-2xl shadow-card w-full order-2 lg:order-1" />
        <div className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-4xl font-bold">By the numbers</h2>
          <p className="mt-3 text-muted-foreground">15 years of compounding trust, delivery, and engineering excellence.</p>
          <div className="mt-8 grid grid-cols-2 gap-6">
            {[
              ["850+", "Machines Installed"], ["620+", "Clients Served"],
              ["140+", "Cities Covered"], ["15+", "Years of Experience"],
            ].map(([n, l]) => (
              <div key={l} className="bg-surface border border-border rounded-xl p-5">
                <div className="text-3xl font-bold text-primary">{n}</div>
                <div className="text-sm text-muted-foreground mt-1">{l}</div>
              </div>
            ))}
          </div>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-md font-semibold">
            Visit our facility <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
