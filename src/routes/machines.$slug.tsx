import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cog,
  Factory,
  ImageIcon,
  MessageCircle,
  Phone,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { QuoteForm } from "@/components/site/QuoteForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getMachine, machines, type Machine } from "@/data/machines";

export const Route = createFileRoute("/machines/$slug")({
  loader: ({ params }): { machine: NonNullable<ReturnType<typeof getMachine>> } => {
    const machine = getMachine(params.slug);
    if (!machine) throw notFound();
    return { machine };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.machine.name} - Trueway Machinery` },
          { name: "description", content: loaderData.machine.short },
          { property: "og:title", content: loaderData.machine.name },
          { property: "og:description", content: loaderData.machine.short },
          { property: "og:image", content: loaderData.machine.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <Layout>
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-bold">Machine not found</h1>
        <Link
          to="/machines"
          className="mt-6 inline-flex rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground"
        >
          See all machines
        </Link>
      </div>
    </Layout>
  ),
  component: MachineDetail,
});

function MachineDetail() {
  const { machine } = Route.useLoaderData() as { machine: Machine };
  const others = machines.filter((m) => m.slug !== machine.slug).slice(0, 3);
  const gallery = machine.gallery.length ? machine.gallery : [machine.image];
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(gallery[0]);

  return (
    <Layout>
      <section className="bg-surface border-b border-border">
        <div className="container-x py-10 md:py-16 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div>
            <Link
              to="/machines"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Machines
            </Link>

            <h1 className="mt-4 text-3xl md:text-5xl font-bold">{machine.name}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{machine.tagline}</p>
            <p className="mt-4 max-w-2xl text-foreground/80">{machine.short}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {machine.industries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-10">
            <div>
              <div className="mb-5 flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">Image Gallery</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {gallery.map((img, index) => (
                  <button
                    type="button"
                    key={img}
                    onClick={() => {
                      setPreviewImage(img);
                      setPreviewOpen(true);
                    }}
                    className={`group relative overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-transform hover:-translate-y-0.5 ${
                      index === 0 ? "sm:col-span-2 xl:col-span-2" : ""
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${machine.name} photo ${index + 1}`}
                      width={1024}
                      height={768}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/45 via-black/5 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                      <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
                        Preview
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2">
                <PlayCircle className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">Product Video</h2>
              </div>
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                <video
                  controls
                  playsInline
                  poster={machine.image}
                  className="aspect-video w-full bg-black object-cover"
                >
                  <source src={machine.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2">
                <Cog className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">Technical Specifications</h2>
              </div>
              <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                {machine.specs.map((spec) => (
                  <div key={spec.label} className="bg-card p-5">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      {spec.label}
                    </div>
                    <div className="mt-1 text-lg font-bold text-foreground">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">Key Features</h2>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {machine.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">Benefits</h2>
              </div>
              <ul className="space-y-3">
                {machine.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-foreground/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2">
                <Factory className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">Industries Served</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {machine.industries.map((industry) => (
                  <span
                    key={industry}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-foreground p-6 text-white shadow-elegant">
              <h3 className="text-xl font-bold">Get a personalized quote</h3>
              <p className="mt-2 text-sm text-white/70">
                Configure your {machine.name} with our experts.
              </p>
              <Link
                to="/quote"
                search={{ machine: machine.slug }}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                Request Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-green px-5 py-3 font-semibold text-white transition hover:bg-brand-green/90"
              >
                Chat on WhatsApp
              </a>
              <div className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between text-white/70">
                  <span>Response time</span>
                  <span className="font-medium text-white">&lt; 24 hours</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Installation</span>
                  <span className="font-medium text-white">7-14 days</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Warranty</span>
                  <span className="font-medium text-white">2 Years</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none">
          <DialogHeader className="sr-only">
            <DialogTitle>{machine.name} image preview</DialogTitle>
            <DialogDescription>Preview of the selected product image.</DialogDescription>
          </DialogHeader>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <img
              src={previewImage}
              alt={machine.name}
              className="max-h-[85vh] w-full object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>

      <section className="border-t border-border bg-surface py-16">
        <div className="container-x">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                More Machines
              </p>
              <h2 className="mt-3 text-2xl md:text-3xl font-bold">Explore other machines</h2>
            </div>
            <Link
              to="/machines"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
            >
              View all machines <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                to="/machines/$slug"
                params={{ slug: other.slug }}
                className="group overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={other.image}
                    alt={other.name}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold">{other.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{other.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
