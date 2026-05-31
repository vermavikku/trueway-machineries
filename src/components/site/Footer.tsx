import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Facebook, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from "lucide-react";
import { machines } from "@/data/machines";

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-20 pb-20 md:pb-0">
      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm text-background/70 max-w-xs">
            Next-generation industrial laser systems engineered for precision, speed and uptime.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-md bg-background/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-background/70">
            {[
              ["/", "Home"], ["/machines", "Machines"], ["/industries", "Industries"],
              ["/about", "About"], ["/gallery", "Gallery"], ["/contact", "Contact"], ["/quote", "Get Quote"],
            ].map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-primary-foreground hover:text-white transition">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Machines</h4>
          <ul className="space-y-2.5 text-sm text-background/70">
            {machines.map((m) => (
              <li key={m.slug}>
                <Link to="/machines/$slug" params={{ slug: m.slug }} className="hover:text-white transition">{m.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-background/70">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> Plot 42, Industrial Estate, Ahmedabad, Gujarat 380015, India</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> +91 98765 43210</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /> sales@truewaymachinery.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="container-x py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-background/60">
          <p>© {new Date().getFullYear()} Trueway Machinery. All rights reserved.</p>
          <p>Made with precision in India.</p>
        </div>
      </div>
    </footer>
  );
}
