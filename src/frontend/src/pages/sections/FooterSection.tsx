import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

function scrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Invisible Grills",
  "Bird Nets",
  "Mosquito Nets",
  "Green Sports Netting",
];

export function FooterSection() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "rehannets",
  );

  return (
    <footer
      id="footer"
      className="bg-primary text-primary-foreground"
      data-ocid="footer.section"
    >
      {/* CTA strip */}
      <div className="bg-primary/90 border-b border-primary-foreground/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl text-primary-foreground">
                Ready to secure your space?
              </h3>
              <p className="text-primary-foreground/80 text-sm mt-1">
                Free site visit — no obligation quote — professional
                installation
              </p>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <a
                href="tel:8652322442"
                className="font-display font-bold text-lg text-primary-foreground hover:text-primary-foreground/80 transition-smooth"
                data-ocid="footer.phone_cta_link"
              >
                📞 8652322442
              </a>
              <Button
                onClick={() => scrollTo("#contact")}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-6"
                data-ocid="footer.book_now_button"
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl text-primary-foreground">
                Rehan Nets
              </span>
            </div>
            <p className="text-primary-foreground/75 text-sm leading-relaxed mb-5">
              Professional netting and safety solutions for residential,
              commercial, and sports applications across Mumbai.
            </p>
            <Badge className="bg-primary-foreground/15 text-primary-foreground border-primary-foreground/20 text-xs">
              ✅ ISI Certified Materials
            </Badge>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-semibold text-primary-foreground mb-5 text-xs uppercase tracking-widest">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-primary-foreground/75 hover:text-primary-foreground text-sm transition-smooth"
                    data-ocid={`footer.nav.${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-primary-foreground mb-5 text-xs uppercase tracking-widest">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li
                  key={s}
                  className="flex items-center gap-2 text-primary-foreground/75 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-primary-foreground mb-5 text-xs uppercase tracking-widest">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:8652322442"
                  className="flex items-center gap-3 text-primary-foreground/75 hover:text-primary-foreground text-sm transition-smooth group"
                  data-ocid="footer.phone_link"
                >
                  <span className="text-base">📞</span>
                  <span className="font-semibold">8652322442</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@rehannets.com"
                  className="flex items-center gap-3 text-primary-foreground/75 hover:text-primary-foreground text-sm transition-smooth"
                  data-ocid="footer.email_link"
                >
                  <span className="text-base">✉️</span>
                  <span>info@rehannets.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/75 text-sm">
                <span className="text-base mt-0.5">📍</span>
                <span>Mumbai, Maharashtra, India</span>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/75 text-sm">
                <span className="text-base mt-0.5">🕐</span>
                <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {year} Rehan Nets. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-foreground/50 hover:text-primary-foreground/80 text-xs transition-smooth"
          >
            Built with love using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
