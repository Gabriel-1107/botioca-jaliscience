import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import CategoriesSection from "@/components/CategoriesSection";
import LocationsSection from "@/components/LocationsSection";
import SocialSection from "@/components/SocialSection";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-botica-cream">
      <Navbar />
      <main>
        <HeroSection />
        <ProductsSection />
        <CategoriesSection />
        <LocationsSection />
        <SocialSection />
      </main>
      <Footer />
    </div>
  );
}
