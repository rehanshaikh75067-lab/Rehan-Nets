export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  icon: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  hours: string;
}
