import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { MachineCard } from "@/components/site/MachineCard";
import { machines } from "@/data/machines";
import heroImg from "@/assets/hero-laser.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import {
  ArrowRight, ShieldCheck, Zap, Wrench, Truck, Headphones, Cog,
  Factory, Car, Plane, Cpu, Sofa, Building2, Quote, Phone, MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trueway Machinery — Industrial Laser Cutting Machines" },
      { name: "description", content: "Next gen industrial laser systems. Fiber, tube and heavy-duty laser cutting machines engineered for precision, speed and reliability." },
      { property: "og:title", content: "Trueway Machinery — Next Gen Industrial Laser Systems" },
      { property: "og:description", content: "High-performance industrial laser systems engineered for speed, accuracy, and reliability." },
    ],
  }),
  component: Index,
});

function useCountUp(target: number, run: boolean, duration = 1500) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setVal(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return val;
}

function Stat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const n = useCountUp(value, show);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-primary">{n}{suffix}</div>
      <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

const whyUs = [
  { icon: Cpu, title: "Advanced Technology", desc: "Latest fiber sources from Raycus & IPG with smart Cypcut controllers." },
  { icon: ShieldCheck, title: "Industry Expertise", desc: "15+ years engineering laser systems for Indian manufacturing." },
  { icon: Zap, title: "Affordable Pricing", desc: "Best-in-class TCO with transparent, EMI-friendly options." },
  { icon: Truck, title: "Fast Delivery", desc: "Pan-India shipping with 7–14 day installation timelines." },
  { icon: Headphones, title: "Technical Support", desc: "24×7 remote support and on-site service engineers." },
  { icon: Cog, title: "Customized Solutions", desc: "Tailored bed sizes, automation and material handling." },
];

const industries = [
  { icon: Car, name: "Automotive" },
  { icon: Factory, name: "Metal Fabrication" },
  { icon: Cpu, name: "Electrical" },
  { icon: Plane, name: "Aerospace" },
  { icon: Sofa, name: "Furniture" },
  { icon: Building2, name: "Industrial Manufacturing" },
];

const testimonials = [
  { name: "Mahesh Patel", company: "Patel Steel Works, Ahmedabad", review: "Trueway's 6kW fiber laser cut our processing time by 40%. The after-sales support has been exceptional." },
  { name: "Rohit Sharma", company: "Sharma Auto Components", review: "Installation in 5 days, training included. The machine has been running 16 hours daily for 18 months without a hitch." },
  { name: "Arjun Reddy", company: "Reddy Fabrication, Hyderabad", review: "Best industrial laser purchase decision we've made. ROI within 14 months. Highly recommended." },
];

function Index() {
  const [tIdx, setTIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTIdx((i) => (i + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-foreground text-white">
        <img
          src={heroImg}
          alt="Industrial fiber laser cutting machine in operation"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/30" />
        <div className="absolute inset-0 bg-grid opacity-10" />

        <div className="relative container-x py-20 md:py-32 lg:py-40 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium backdrop-blur animate-fade-up">
            <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
            Next Gen Industrial Laser System
          </div>
          <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] animate-fade-up">
            Precision Laser Technology for <span className="text-primary">Modern Manufacturing</span>
          </h1>
          <p className="mt-6 text-base md:text-xl text-white/75 max-w-2xl animate-fade-up">
            High-performance industrial laser systems engineered for speed, accuracy, and reliability — built for India's most demanding production floors.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up">
            <Link to="/quote" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md font-semibold shadow-elegant transition">
              Get Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/machines" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white px-6 py-3.5 rounded-md font-semibold transition">
              View Machines
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {["Fast Installation", "Industrial Grade Quality", "Expert Support", "Pan India Service"].map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm text-white/80">
                <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MACHINES */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Product Range</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Our Laser Machine Solutions</h2>
            <p className="mt-3 text-muted-foreground max-w-xl">From compact marking units to 40kW heavy-duty plate cutters — engineered for every production scale.</p>
          </div>
          <Link to="/machines" className="self-start md:self-end inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all">
            View all machines <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {machines.map((m) => <MachineCard key={m.slug} m={m} />)}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-surface border-y border-border py-20 md:py-28">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Why Trueway</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Engineered for production. Built to last.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map((w) => (
              <div key={w.title} className="group bg-card border border-border rounded-xl p-6 hover:border-primary hover:shadow-elegant transition-all">
                <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <w.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-x py-20 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          <Stat value={850} suffix="+" label="Machines Installed" />
          <Stat value={620} suffix="+" label="Clients Served" />
          <Stat value={140} suffix="+" label="Cities Covered" />
          <Stat value={15} suffix="+" label="Years of Experience" />
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-foreground text-white py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-[0.06]" />
        <div className="container-x relative">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Industries Served</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Trusted across India's industrial sectors</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((i) => (
              <div key={i.name} className="bg-white/5 hover:bg-primary border border-white/10 rounded-xl p-6 text-center transition-all hover:-translate-y-1 cursor-pointer">
                <i.icon className="h-8 w-8 mx-auto text-brand-green" />
                <div className="mt-3 text-sm font-semibold">{i.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-x py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Customer Stories</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold">What our customers say</h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-card">
            <Quote className="h-10 w-10 text-primary/30" />
            <p className="mt-4 text-lg md:text-2xl leading-relaxed text-foreground">
              "{testimonials[tIdx].review}"
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-brand-orange flex items-center justify-center text-white font-bold">
                {testimonials[tIdx].name.charAt(0)}
              </div>
              <div>
                <div className="font-bold">{testimonials[tIdx].name}</div>
                <div className="text-sm text-muted-foreground">{testimonials[tIdx].company}</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setTIdx(i)}
                className={`h-2 rounded-full transition-all ${i === tIdx ? "w-8 bg-primary" : "w-2 bg-border"}`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-20 md:pb-28">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-[oklch(0.35_0.15_22)] text-primary-foreground p-10 md:p-16">
          <img src={gallery1} alt="" width={1024} height={1024} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-15" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold">Ready to upgrade your production line?</h2>
            <p className="mt-4 text-white/85 text-lg">Get a customized quote within 24 hours. No commitments.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3.5 rounded-md font-semibold shadow-elegant hover:bg-white/90">
                Get Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:+919876543210" className="inline-flex items-center gap-2 border-2 border-white/30 hover:bg-white/10 px-6 py-3.5 rounded-md font-semibold">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green/90 px-6 py-3.5 rounded-md font-semibold">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
