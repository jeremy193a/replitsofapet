import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ValueProposition from "@/components/ValueProposition";
import ProductGallery from "@/components/ProductGallery";
import FeaturesDeepDive from "@/components/FeaturesDeepDive";
import Testimonials from "@/components/Testimonials";
import SizeGuide from "@/components/SizeGuide";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <ValueProposition />
        <ProductGallery />
        <FeaturesDeepDive />
        <Testimonials />
        <SizeGuide />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
