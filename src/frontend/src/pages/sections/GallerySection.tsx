import { Badge } from "@/components/ui/badge";
import { galleryItems } from "@/data";
import type { GalleryItem } from "@/types";
import { useState } from "react";

const categories = [
  "All",
  "Invisible Grills",
  "Bird Nets",
  "Mosquito Nets",
  "Sports Netting",
];

function GalleryCard({
  item,
  index,
  onClick,
}: { item: GalleryItem; index: number; onClick: () => void }) {
  return (
    <button
      type="button"
      className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-smooth focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      onClick={onClick}
      aria-label={`View: ${item.alt}`}
      data-ocid={`gallery.item.${index + 1}`}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="w-full h-full object-cover transition-smooth group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-smooth flex items-end p-4">
        <span className="text-card text-sm font-semibold truncate opacity-0 group-hover:opacity-100 transition-smooth">
          {item.alt}
        </span>
      </div>
      <div className="absolute top-3 left-3">
        <Badge className="bg-primary text-primary-foreground border-0 text-xs font-semibold shadow-sm">
          {item.category}
        </Badge>
      </div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
        <span className="w-10 h-10 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center text-card text-lg">
          🔍
        </span>
      </div>
    </button>
  );
}

export function GallerySection() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    active === "All"
      ? galleryItems
      : galleryItems.filter((i) => i.category === active);

  return (
    <section
      id="gallery"
      className="bg-background py-20 lg:py-28"
      data-ocid="gallery.section"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge className="bg-primary/10 text-primary border-primary/25 mb-4 font-semibold">
            Our Work
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Project Gallery
          </h2>
          <p className="text-muted-foreground text-lg">
            See our installations across Mumbai — quality craftsmanship you can
            count on.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className="flex flex-wrap gap-2 justify-center mb-10"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-smooth ${
                active === cat
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground border border-border hover:text-primary hover:border-primary/40 hover:bg-primary/5"
              }`}
              data-ocid={`gallery.filter.${cat.toLowerCase().replace(/ /g, "_")}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, i) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={i}
              onClick={() => setLightbox(item)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="gallery.empty_state"
          >
            No photos in this category yet.
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <dialog
          className="fixed inset-0 z-50 w-full h-full bg-foreground/85 backdrop-blur-sm flex items-center justify-center p-4 open:flex"
          open
          onClick={() => setLightbox(null)}
          onKeyDown={(e) => e.key === "Escape" && setLightbox(null)}
          data-ocid="gallery.dialog"
          aria-label={lightbox.alt}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute -top-12 right-0 flex items-center gap-2 text-card/80 hover:text-card transition-smooth text-sm font-medium"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              data-ocid="gallery.close_button"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Close
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <div className="text-center mt-4">
              <Badge className="bg-primary text-primary-foreground border-0">
                {lightbox.category}
              </Badge>
              <p className="text-card/80 text-sm mt-2">{lightbox.alt}</p>
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
