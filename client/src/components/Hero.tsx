import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Happy_dog_on_pet_sofa_2c48b55f.png";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Happy pet on comfortable sofa" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 leading-tight">
          Ultimate Comfort for Your Beloved Pets
        </h1>
        <p className="text-lg md:text-xl mb-8 leading-relaxed max-w-2xl mx-auto text-white/90">
          Premium orthopedic pet sofas designed with love. Give your furry friends the comfort they deserve.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="px-8 backdrop-blur-md bg-primary/90 border border-primary-border hover-elevate active-elevate-2"
            data-testid="button-shop-now"
          >
            Shop Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="px-8 backdrop-blur-md bg-background/10 text-white border-white/30 hover-elevate active-elevate-2"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
        <p className="mt-8 text-sm text-white/80" data-testid="text-trust-indicator">
          Loved by 10,000+ pets and their humans
        </p>
      </div>
    </section>
  );
}
