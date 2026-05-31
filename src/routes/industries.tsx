import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { Car, Factory, Cpu, Plane, Sofa, Building2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve — Trueway Machinery" },
      { name: "description", content: "From automotive to aerospace, Trueway laser systems power India's most demanding industrial sectors." },
      { property: "og:title", content: "Industries We Serve" },
      { property: "og:description", content: "Laser solutions across automotive, fabrication, aerospace, electrical and more." },
    ],
  }),
  component: IndustriesPage,
});

const industries = [
  { icon: Car, name: "Automotive", desc: "Chassis components, body panels, exhaust systems and BIW parts with high repeatability." },
  { icon: Factory, name: "Metal Fabrication", desc: "Job-shop versatility with rapid material switching from MS to SS to aluminum." },
  { icon: Cpu, name: "Electrical", desc: "Switchgear enclosures, control panels and cabinets with clean dross-free edges." },
  { icon: Plane, name: "Aerospace", desc: "Tight-tolerance precision components with full traceability and laser marking." },
  { icon: Sofa, name: "Furniture", desc: "Decorative metal furniture, lighting fixtures and architectural elements." },
  { icon: Building2, name: "Industrial Manufacturing", desc: "Heavy machinery components, structural parts and OEM batch production." },
];

function IndustriesPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Sectors We Power"
        title="Industries We Serve"
        subtitle="Trueway laser systems are deployed across India's most demanding manufacturing sectors — built to handle real-world production conditions."
      />
      <section className="container-x py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((i) => (
            <div key={i.name} className="group relative bg-card border border-border rounded-2xl p-7 hover:border-primary transition-all overflow-hidden">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/5 group-hover:bg-primary/10 transition" />
              <div className="relative">
                <div className="h-14 w-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition">
                  <i.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{i.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{i.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/quote" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-md font-semibold shadow-card hover:shadow-elegant">
            Discuss your application <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
