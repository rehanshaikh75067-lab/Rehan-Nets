import { Button } from "@/components/ui/button";
import { Menu, Shield, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function scrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-md border-b border-border"
          : "bg-card/90 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("#home")}
            className="flex items-center gap-2.5 group"
            aria-label="Rehan Nets — go to home"
            data-ocid="header.logo"
          >
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm group-hover:shadow-md transition-smooth">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground tracking-tight">
              Rehan <span className="text-primary">Nets</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/8 transition-smooth"
                data-ocid={`header.nav.${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Book Now CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:8652322442"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth"
            >
              📞 8652322442
            </a>
            <Button
              onClick={() => scrollTo("#contact")}
              className="btn-primary"
              data-ocid="header.book_now_button"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-smooth"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="header.mobile_menu_toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden bg-card border-t border-border px-4 pb-4 shadow-lg"
          data-ocid="header.mobile_menu"
        >
          <nav className="flex flex-col gap-1 pt-3">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => {
                  scrollTo(link.href);
                  setMenuOpen(false);
                }}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/8 transition-smooth"
                data-ocid={`header.mobile_nav.${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-border mt-2 flex flex-col gap-2">
              <a
                href="tel:8652322442"
                className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/8 transition-smooth"
              >
                📞 8652322442
              </a>
              <Button
                onClick={() => {
                  scrollTo("#contact");
                  setMenuOpen(false);
                }}
                className="btn-primary w-full"
                data-ocid="header.mobile_book_now_button"
              >
                Book Now
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
