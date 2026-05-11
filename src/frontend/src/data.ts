import type { ContactInfo, GalleryItem, Service } from "./types";

export const services: Service[] = [
  {
    id: "invisible-grills",
    title: "Invisible Grills",
    description:
      "Elegant stainless steel cable safety grills for balconies that preserve your unobstructed view while keeping your family safe.",
    image: "/assets/generated/service-invisible-grills.dim_600x500.jpg",
    features: [
      "316 grade stainless steel",
      "UV & corrosion resistant",
      "Easy maintenance",
      "Custom sizing",
    ],
    icon: "🏗️",
  },
  {
    id: "bird-nets",
    title: "Bird Nets",
    description:
      "Durable bird exclusion netting for buildings, AC units, and ledges — keeping your property clean and hygienic year-round.",
    image: "/assets/generated/service-bird-nets.dim_600x500.jpg",
    features: [
      "HDPE UV-treated mesh",
      "Odorless & non-toxic",
      "All building types",
      "10-year warranty",
    ],
    icon: "🐦",
  },
  {
    id: "mosquito-nets",
    title: "Mosquito Nets",
    description:
      "Modern retractable and framed mosquito screens for windows and doors — enjoy fresh air without the insects.",
    image: "/assets/generated/service-mosquito-nets.dim_600x500.jpg",
    features: [
      "Fiberglass & aluminum",
      "Retractable options",
      "Custom color frames",
      "Easy installation",
    ],
    icon: "🪟",
  },
  {
    id: "sports-netting",
    title: "Green Sports Netting",
    description:
      "High-quality green netting for football grounds, cricket pitches, tennis courts, and multi-sport turf facilities.",
    image: "/assets/generated/service-sports-netting.dim_600x500.jpg",
    features: [
      "High-tensile HDPE",
      "UV stabilized green",
      "Heavy-duty posts",
      "Custom dimensions",
    ],
    icon: "⚽",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/assets/generated/gallery-1.dim_600x450.jpg",
    alt: "Invisible grills on high-rise balcony",
    category: "Invisible Grills",
  },
  {
    id: "g2",
    src: "/assets/generated/gallery-2.dim_600x450.jpg",
    alt: "Bird net on apartment building",
    category: "Bird Nets",
  },
  {
    id: "g3",
    src: "/assets/generated/gallery-3.dim_600x450.jpg",
    alt: "Mosquito net on window",
    category: "Mosquito Nets",
  },
  {
    id: "g4",
    src: "/assets/generated/gallery-4.dim_600x450.jpg",
    alt: "Sports netting on football turf",
    category: "Sports Netting",
  },
  {
    id: "g5",
    src: "/assets/generated/gallery-5.dim_600x450.jpg",
    alt: "Close-up invisible grill cables",
    category: "Invisible Grills",
  },
  {
    id: "g6",
    src: "/assets/generated/gallery-6.dim_600x450.jpg",
    alt: "Bird net installation in progress",
    category: "Bird Nets",
  },
];

export const contactInfo: ContactInfo = {
  phone: "8652322442",
  email: "info@rehannets.com",
  address: "Mumbai, Maharashtra, India",
  hours: "Mon – Sat: 9:00 AM – 7:00 PM",
};

export const stats = [
  { value: "5000+", label: "Projects Completed" },
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Happy Clients" },
  { value: "100%", label: "Satisfaction Rate" },
];
