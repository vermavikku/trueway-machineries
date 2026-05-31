import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { machines } from "@/data/machines";

export function QuoteForm({ defaultMachine }: { defaultMachine?: string }) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setDone(true);
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-card border border-border p-8 md:p-10 text-center shadow-card animate-fade-up">
        <div className="mx-auto h-14 w-14 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center mb-4">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Thank you!</h3>
        <p className="mt-2 text-muted-foreground">
          Your request has been received. Our team will reach out within 24 business hours with a tailored quote.
        </p>
        <button
          onClick={() => setDone(false)}
          className="mt-6 inline-flex bg-primary text-primary-foreground px-5 py-2.5 rounded-md font-semibold hover:bg-primary/90"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const field = "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition";

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-card border border-border p-6 md:p-8 shadow-card grid gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full Name *</label>
          <input required name="name" className={field + " mt-1.5"} placeholder="Rajesh Kumar" />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company *</label>
          <input required name="company" className={field + " mt-1.5"} placeholder="Acme Engineering" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone *</label>
          <input required type="tel" name="phone" className={field + " mt-1.5"} placeholder="+91 98765 43210" />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email *</label>
          <input required type="email" name="email" className={field + " mt-1.5"} placeholder="you@company.com" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">City *</label>
          <input required name="city" className={field + " mt-1.5"} placeholder="Ahmedabad" />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Machine Interested In</label>
          <select name="machine" defaultValue={defaultMachine ?? ""} className={field + " mt-1.5"}>
            <option value="">Select a machine</option>
            {machines.map((m) => (
              <option key={m.slug} value={m.slug}>{m.name}</option>
            ))}
            <option value="other">Other / Not sure</option>
          </select>
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</label>
        <textarea name="message" rows={4} className={field + " mt-1.5 resize-none"} placeholder="Tell us about your application, materials, thickness range, expected production volume..." />
      </div>
      <button
        disabled={submitting}
        className="mt-2 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-md font-semibold hover:bg-primary/90 disabled:opacity-70 transition shadow-card hover:shadow-elegant"
      >
        {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : "Request Quote"}
      </button>
      <p className="text-xs text-muted-foreground text-center">We respect your privacy. Your details are never shared.</p>
    </form>
  );
}
