import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("POST", "/api/contact", {
        email,
        type: "newsletter",
        message: null,
      });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been subscribed to our newsletter.",
      });
      setEmail("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    newsletterMutation.mutate(email);
  };

  return (
    <footer className="bg-card border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">Sofa Pet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Premium comfort for pets who deserve the best. Made with love, built to last.
            </p>
            <div className="flex gap-4">
              <button 
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="link-facebook"
                onClick={() => console.log("Facebook clicked")}
              >
                <Facebook className="w-5 h-5" />
              </button>
              <button 
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="link-instagram"
                onClick={() => console.log("Instagram clicked")}
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button 
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="link-twitter"
                onClick={() => console.log("Twitter clicked")}
              >
                <Twitter className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 p-1 rounded-md"
                  data-testid="link-about"
                  onClick={() => console.log("About clicked")}
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 p-1 rounded-md"
                  data-testid="link-shipping"
                  onClick={() => console.log("Shipping clicked")}
                >
                  Shipping & Returns
                </button>
              </li>
              <li>
                <button 
                  className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 p-1 rounded-md"
                  data-testid="link-faq"
                  onClick={() => console.log("FAQ clicked")}
                >
                  FAQ
                </button>
              </li>
              <li>
                <button 
                  className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 p-1 rounded-md"
                  data-testid="link-contact"
                  onClick={() => console.log("Contact clicked")}
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get updates on new products and special offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                data-testid="input-newsletter-email"
                required
              />
              <Button 
                type="submit" 
                size="icon" 
                data-testid="button-subscribe"
                disabled={newsletterMutation.isPending}
              >
                <Mail className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2025 Sofa Pet. All rights reserved.</p>
          <div className="flex gap-6">
            <button 
              className="hover:text-foreground hover-elevate active-elevate-2 p-1 rounded-md"
              data-testid="link-privacy"
              onClick={() => console.log("Privacy clicked")}
            >
              Privacy Policy
            </button>
            <button 
              className="hover:text-foreground hover-elevate active-elevate-2 p-1 rounded-md"
              data-testid="link-terms"
              onClick={() => console.log("Terms clicked")}
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
