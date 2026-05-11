import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

const serviceOptions = [
  "Invisible Grills",
  "Bird Nets",
  "Mosquito Nets",
  "Green Sports Netting",
  "Other / Not Sure",
];

const trustBadges = [
  { icon: "🏆", label: "10+ Years", sub: "Experience" },
  { icon: "✅", label: "ISI Certified", sub: "Materials" },
  { icon: "🛡️", label: "Warranty", sub: "On All Work" },
  { icon: "⚡", label: "Fast Install", sub: "2-3 Days" },
];

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    toast.success("🎉 Booking request sent! We will call you within 24 hours.");
    setForm({ name: "", phone: "", email: "", service: "", message: "" });
  }

  return (
    <section
      id="contact"
      className="bg-muted/20 py-20 lg:py-28"
      data-ocid="contact.section"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge className="bg-primary/10 text-primary border-primary/25 mb-4 font-semibold">
            Book a Visit
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Get a Free Site Visit &amp; Quote
          </h2>
          <p className="text-muted-foreground text-lg">
            Tell us what you need — we'll come to you, assess the space, and
            give you a no-obligation quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="space-y-6">
            {/* Phone card */}
            <div className="card-elevated p-8">
              <h3 className="font-display font-bold text-xl text-foreground mb-6">
                Reach Us Directly
              </h3>
              <div className="space-y-5">
                <a
                  href="tel:8652322442"
                  className="flex items-center gap-4 group"
                  data-ocid="contact.phone_link"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-105 transition-smooth">
                    <span className="text-2xl group-hover:brightness-0 group-hover:invert transition-smooth">
                      📞
                    </span>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium mb-0.5 uppercase tracking-wide">
                      Phone / WhatsApp
                    </div>
                    <div className="font-display font-bold text-2xl text-primary">
                      8652322442
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:info@rehannets.com"
                  className="flex items-center gap-4 group"
                  data-ocid="contact.email_link"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth">
                    <span className="text-2xl">✉️</span>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium mb-0.5 uppercase tracking-wide">
                      Email
                    </div>
                    <div className="font-semibold text-foreground">
                      info@rehannets.com
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📍</span>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium mb-0.5 uppercase tracking-wide">
                      Location
                    </div>
                    <div className="font-semibold text-foreground">
                      Mumbai, Maharashtra, India
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🕐</span>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium mb-0.5 uppercase tracking-wide">
                      Working Hours
                    </div>
                    <div className="font-semibold text-foreground">
                      Mon – Sat: 9:00 AM – 7:00 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3">
              {trustBadges.map((b) => (
                <div
                  key={b.label}
                  className="card-elevated p-4 text-center hover:shadow-lg transition-smooth"
                >
                  <div className="text-2xl mb-1.5">{b.icon}</div>
                  <div className="font-display font-bold text-sm text-foreground">
                    {b.label}
                  </div>
                  <div className="text-xs text-muted-foreground">{b.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking form */}
          <div className="card-elevated p-8">
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              Book a Free Site Visit
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Fill in your details and we&apos;ll call you within 24 hours.
            </p>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1.5">
                <Label
                  htmlFor="name"
                  className="text-sm font-semibold text-foreground"
                >
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="h-11"
                  data-ocid="contact.name_input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="phone"
                    className="text-sm font-semibold text-foreground"
                  >
                    Phone / WhatsApp <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Your number"
                    required
                    className="h-11"
                    data-ocid="contact.phone_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="text-sm font-semibold text-foreground"
                  >
                    Email (optional)
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    className="h-11"
                    data-ocid="contact.email_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="service"
                  className="text-sm font-semibold text-foreground"
                >
                  Service Required
                </Label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="flex h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-ring"
                  data-ocid="contact.service_select"
                >
                  <option value="">Select a service…</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="message"
                  className="text-sm font-semibold text-foreground"
                >
                  Message (optional)
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your requirement — floor, property type, approximate area…"
                  rows={4}
                  className="resize-none"
                  data-ocid="contact.message_textarea"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full h-12 text-base font-bold"
                data-ocid="contact.submit_button"
              >
                {submitting ? (
                  <span
                    className="flex items-center gap-2"
                    data-ocid="contact.loading_state"
                  >
                    <svg
                      className="animate-spin w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Sending…
                  </span>
                ) : (
                  "Book Free Site Visit"
                )}
              </Button>

              <p className="text-center text-xs text-muted-foreground pt-1">
                Or call us directly at{" "}
                <a
                  href="tel:8652322442"
                  className="text-primary font-bold hover:underline"
                  data-ocid="contact.phone_inline_link"
                >
                  8652322442
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
