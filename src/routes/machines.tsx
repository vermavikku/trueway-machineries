import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { MachineCard } from "@/components/site/MachineCard";
import { machines } from "@/data/machines";

export const Route = createFileRoute("/machines")({
  head: () => ({
    meta: [
      { title: "Industrial Laser Machines — Trueway Machinery" },
      {
        name: "description",
        content:
          "Browse our complete range of fiber laser cutting, tube laser, heavy-duty plate cutting and laser marking machines.",
      },
      { property: "og:title", content: "Our Laser Machine Solutions" },
      {
        property: "og:description",
        content: "Fiber, tube, heavy-duty and marking laser systems for every production scale.",
      },
    ],
  }),
  component: MachinesPage,
});

function MachinesPage() {
  const { pathname } = useLocation();

  if (pathname !== "/machines") {
    return <Outlet />;
  }

  return (
    <Layout>
      <PageHeader
        eyebrow="Product Catalogue"
        title="Our Laser Machine Solutions"
        subtitle="From compact marking units to 40kW heavy-duty plate cutters — every machine is built to deliver uptime, precision, and a fast return on investment."
      />
      <section className="container-x py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {machines.map((m) => (
            <MachineCard key={m.slug} m={m} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
