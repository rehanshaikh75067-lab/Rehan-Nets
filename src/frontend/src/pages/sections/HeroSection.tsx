import { Button } from "@/components/ui/button";
import { stats } from "@/data";

function scrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-balcony-grill.dim_1400x700.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/55 to-foreground/80" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center flex-1 flex flex-col items-center justify-center">
        <div className="max-w-4xl mx-auto">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 bg-primary/25 border border-primary/50 text-primary-foreground rounded-full px-5 py-2 text-sm font-semibold mb-8 backdrop-blur-sm shadow-sm">
            <span
              className="w-2 h-2 rounded-full bg-primary animate-pulse"
              aria-hidden="true"
            />
            Mumbai&apos;s Most Trusted Netting Company
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-card leading-[1.05] mb-6 tracking-tight">
            Your Safety, <span className="text-primary">Our Craft</span>
          </h1>

          <p className="text-card/85 text-lg sm:text-xl mb-4 leading-relaxed max-w-2xl mx-auto">
            Premium Invisible Grills, Bird Nets, Mosquito Nets &amp; Sports
            Netting — installed with precision by certified professionals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-10 text-sm">
            {[
              "Invisible Grills",
              "Bird Nets",
              "Mosquito Nets",
              "Sports Netting",
            ].map((s) => (
              <span
                key={s}
                className="flex items-center gap-1.5 text-card/80 font-medium"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                {s}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => scrollTo("#contact")}
              className="btn-primary text-base px-10 py-4 h-auto shadow-lg text-card bg-primary hover:bg-primary/90"
              data-ocid="hero.book_now_button"
            >
              Book Free Site Visit
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollTo("#services")}
              className="border-card/40 text-card bg-card/10 hover:bg-card/20 backdrop-blur-sm text-base px-10 py-4 h-auto"
              data-ocid="hero.view_services_button"
            >
              Explore Services
            </Button>
          </div>

          <a
            href="tel:8652322442"
            className="inline-flex items-center gap-2 mt-6 text-card/70 hover:text-primary transition-smooth text-sm font-medium"
            data-ocid="hero.phone_link"
          >
            <span className="text-base">📞</span>
            Call Now: <span className="font-bold text-primary">8652322442</span>
          </a>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card/12 backdrop-blur-sm border border-card/20 rounded-2xl px-4 py-5 text-center hover:bg-card/20 transition-smooth"
            >
              <div className="font-display font-bold text-3xl sm:text-4xl text-card mb-1 leading-none">
                {stat.value}
              </div>
              <div className="text-card/65 text-xs sm:text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 pb-8 animate-bounce" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-card/40 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1 h-3 bg-card/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
