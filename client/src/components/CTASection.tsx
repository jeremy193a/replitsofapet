import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Truck, RotateCcw } from "lucide-react";
import { useState } from "react";
import ContactDialog from "./ContactDialog";

export default function CTASection() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      <section className="py-16 md:py-32 px-6 bg-gradient-to-b from-background to-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-poppins text-3xl md:text-5xl font-semibold mb-6">
            Give Your Pet the Comfort They Deserve
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of happy pet owners who have transformed their pets' sleep experience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="px-8"
              data-testid="button-shop-now-cta"
            >
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              data-testid="button-contact-us"
              onClick={() => setContactOpen(true)}
            >
              Contact Us
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="flex flex-col items-center gap-2">
              <Truck className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">Free Shipping</p>
              <p className="text-sm text-muted-foreground">On orders over $50</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <RotateCcw className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">30-Day Returns</p>
              <p className="text-sm text-muted-foreground">No questions asked</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Shield className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">2-Year Warranty</p>
              <p className="text-sm text-muted-foreground">Quality guaranteed</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
