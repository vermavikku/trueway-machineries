import { Phone, Mail, MessageCircle } from "lucide-react";

const PHONE = "+919876543210";
const WHATSAPP = "919876543210";
const EMAIL = "sales@truewaymachinery.com";

const items = [
  { href: `tel:${PHONE}`, label: "Call", icon: Phone, color: "bg-primary", external: false },
  { href: `https://wa.me/${WHATSAPP}`, label: "WhatsApp", icon: MessageCircle, color: "bg-brand-green", external: true },
  { href: `mailto:${EMAIL}`, label: "Email", icon: Mail, color: "bg-brand-orange", external: false },
];

export function FloatingContact() {
  return (
    <>
      {/* Desktop side rail */}
      <div className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col gap-3">
        {items.map((it) => (
          <a
            key={it.label}
            href={it.href}
            target={it.external ? "_blank" : undefined}
            rel={it.external ? "noopener noreferrer" : undefined}
            className={`group relative h-12 w-12 rounded-full ${it.color} text-white flex items-center justify-center shadow-elegant hover:scale-110 transition-transform animate-pulse-ring`}
            aria-label={it.label}
          >
            <it.icon className="h-5 w-5" />
            <span className="absolute right-full mr-3 px-2.5 py-1 rounded bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
              {it.label}
            </span>
          </a>
        ))}
      </div>

      {/* Mobile bottom bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-background border-t border-border shadow-elegant">
        <div className="grid grid-cols-3">
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href}
              target={it.external ? "_blank" : undefined}
              rel={it.external ? "noopener noreferrer" : undefined}
              className="flex flex-col items-center gap-1 py-3 active:bg-muted"
            >
              <div className={`h-9 w-9 rounded-full ${it.color} text-white flex items-center justify-center`}>
                <it.icon className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-medium text-foreground">{it.label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
