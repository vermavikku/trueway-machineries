import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Home" },
  { to: "/machines", label: "Machines" },
  { to: "/industries", label: "Industries" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      setMenuMounted(true);
      const raf = window.requestAnimationFrame(() => setMenuVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    setMenuVisible(false);
    const timeout = window.setTimeout(() => setMenuMounted(false), 300);
    return () => window.clearTimeout(timeout);
  }, [open]);

  useEffect(() => {
    if (!menuMounted) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuMounted]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all ${
        scrolled ? "bg-background/90 backdrop-blur border-b border-border" : "bg-background"
      }`}
    >
      <div className="container-x flex h-16 items-center gap-2 lg:hidden">
        <button
          className="p-2 -ml-2 text-foreground"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        <Logo />
      </div>

      <div className="container-x hidden h-20 items-center justify-between lg:flex">
        <Logo />

        <nav className="flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-md"
              activeProps={{ className: "!text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/quote"
            className="hidden sm:inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-4 lg:px-5 py-2.5 text-sm font-semibold rounded-md hover:bg-primary/90 transition-all shadow-card hover:shadow-elegant"
          >
            Get Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {menuMounted && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${
              menuVisible ? "opacity-100" : "opacity-0"
            }`}
            onClick={() => setOpen(false)}
            aria-label="Close menu overlay"
          />

          <aside
            className={`absolute left-0 top-0 h-full w-[min(22rem,88vw)] bg-white text-foreground shadow-2xl transition-transform duration-300 ease-out ${
              menuVisible ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="border-b border-border/70 bg-gradient-to-r from-background to-surface px-4 py-4">
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  className="p-2 -mr-2 text-foreground"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-primary">
                Quick navigation
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse machines, industries, and contact options.
              </p>
            </div>

            <nav className="flex flex-col gap-2 px-4 py-5">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base font-medium text-foreground/80 transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
                  activeProps={{ className: "border-primary/40 bg-primary/10 text-primary" }}
                >
                  <span>{n.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              ))}

              <Link
                to="/quote"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-primary-foreground shadow-card transition hover:bg-primary/90"
              >
                Get Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </aside>
        </div>
      )}
    </header>
  );
}
