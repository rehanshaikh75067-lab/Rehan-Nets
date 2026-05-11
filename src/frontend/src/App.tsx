import { Layout } from "@/components/Layout";
import { ContactSection } from "@/pages/sections/ContactSection";
import { FooterSection } from "@/pages/sections/FooterSection";
import { GallerySection } from "@/pages/sections/GallerySection";
import { HeroSection } from "@/pages/sections/HeroSection";
import { ServicesSection } from "@/pages/sections/ServicesSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <ContactSection />
      <FooterSection />
    </Layout>
  );
}
