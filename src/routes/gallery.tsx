import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import gal1 from "@/assets/gallery-1.jpg";
import gal2 from "@/assets/gallery-2.jpg";
import gal3 from "@/assets/gallery-3.jpg";
import gal4 from "@/assets/gallery-4.jpg";
import fiber from "@/assets/machine-fiber.jpg";
import tube from "@/assets/machine-tube.jpg";
import sheet from "@/assets/machine-sheet.jpg";
import marking from "@/assets/machine-marking.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Trueway Machinery" },
      { name: "description", content: "Photos of our machines, factory floor and installations across India." },
      { property: "og:title", content: "Trueway Machinery Gallery" },
      { property: "og:description", content: "See our manufacturing facility, machines and installations." },
    ],
  }),
  component: GalleryPage,
});

const items = [
  { src: gal1, alt: "Factory floor", h: "row-span-2" },
  { src: fiber, alt: "Fiber laser machine", h: "" },
  { src: gal2, alt: "Laser cutting close up", h: "" },
  { src: tube, alt: "Tube laser cutter", h: "" },
  { src: gal3, alt: "Engineer at work", h: "row-span-2" },
  { src: sheet, alt: "Heavy duty sheet laser", h: "" },
  { src: gal4, alt: "Cut steel parts", h: "" },
  { src: marking, alt: "Laser marking machine", h: "" },
];

function GalleryPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Visual Tour"
        title="Inside Trueway"
        subtitle="Machines, factory floor and installations — the work behind every Trueway laser system."
      />
      <section className="container-x py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[240px] gap-3 md:gap-4">
          {items.map((it, i) => (
            <figure key={i} className={`relative group overflow-hidden rounded-xl bg-surface ${it.h}`}>
              <img src={it.src} alt={it.alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition">
                {it.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Layout>
  );
}
