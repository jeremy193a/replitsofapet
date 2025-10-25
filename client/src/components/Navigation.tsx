import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, X, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navigation() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    const initialTheme = stored || "light";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Shop", href: "#shop" },
    { label: "Features", href: "#features" },
    { label: "Sizes", href: "#sizes" },
    { label: "Reviews", href: "#reviews" }
  ];

  return (
    <nav 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md bg-background/80 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="font-poppins text-xl md:text-2xl font-semibold" data-testid="logo">
              Sofa Pet
            </h1>
            
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => console.log(`Navigate to ${link.href}`)}
                  className="text-sm font-medium hover:text-primary hover-elevate active-elevate-2 p-2 rounded-md transition-colors"
                  data-testid={`link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex"
              data-testid="button-cart"
              onClick={() => console.log("Cart clicked")}
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
            
            <Button
              variant="default"
              className="hidden md:flex"
              data-testid="button-buy-now-nav"
              onClick={() => console.log("Buy Now clicked")}
            >
              Buy Now
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    console.log(`Navigate to ${link.href}`);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left font-medium hover:text-primary hover-elevate active-elevate-2 p-2 rounded-md transition-colors"
                  data-testid={`mobile-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </button>
              ))}
              <Button
                className="w-full"
                data-testid="button-buy-now-mobile"
                onClick={() => {
                  console.log("Buy Now clicked");
                  setMobileMenuOpen(false);
                }}
              >
                Buy Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
