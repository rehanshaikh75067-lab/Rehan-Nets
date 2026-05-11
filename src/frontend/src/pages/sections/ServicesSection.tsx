import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services } from "@/data";
import type { Service } from "@/types";

function scrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <div
      className="card-elevated overflow-hidden group hover:shadow-2xl transition-smooth flex flex-col"
      data-ocid={`services.item.${index + 1}`}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
        <div className="absolute bottom-3 left-4">
          <Badge className="bg-primary text-primary-foreground border-0 text-xs font-bold shadow-sm">
            {service.icon} {service.title}
          </Badge>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-bold text-lg text-foreground mb-2">
          {service.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {service.description}
        </p>
        <ul className="space-y-2 mb-6 flex-1">
          {service.features.map((feat) => (
            <li
              key={feat}
              className="flex items-center gap-2.5 text-sm text-foreground/80"
            >
              <span
                className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              >
                <svg
                  className="w-2.5 h-2.5 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              {feat}
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          className="w-full border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth font-semibold"
          onClick={() => scrollTo("#contact")}
          data-ocid={`services.get_quote_button.${index + 1}`}
        >
          Get a Free Quote
        </Button>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-muted/20 py-20 lg:py-28"
      data-ocid="services.section"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge className="bg-primary/10 text-primary border-primary/25 mb-4 font-semibold">
            What We Do
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From invisible safety grills to cricket enclosures — we cover every
            netting need with precision and premium quality materials.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center bg-card rounded-2xl p-8 border border-border shadow-sm">
          <h3 className="font-display font-bold text-xl text-foreground mb-2">
            Need a custom solution?
          </h3>
          <p className="text-muted-foreground mb-6">
            We handle any size project — residential buildings, commercial
            complexes, schools, sports facilities &amp; more.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => scrollTo("#contact")}
              className="btn-primary px-10"
              data-ocid="services.cta_button"
            >
              Get a Free Quote
            </Button>
            <a
              href="tel:8652322442"
              className="flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-smooth text-sm"
              data-ocid="services.phone_link"
            >
              <span>📞</span>
              8652322442
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
