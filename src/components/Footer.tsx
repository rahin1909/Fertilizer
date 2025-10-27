import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Leaf, Facebook, Twitter, Linkedin, Youtube } from "lucide-react";
import countyLogo from "@/assets/county-logo.jpeg";

const Footer = () => {
  const quickLinks = [
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Impact", href: "#impact" },
    { label: "Contact", href: "#contact" },
  ];

  const products = [
    { label: "O.P.F. Fertilizer", href: "#products" },
    { label: "Urea Fertilizer", href: "#products" },
    { label: "Bio Hunter Pesticide", href: "#products" },
    { label: "Custom Blends", href: "#products" },
  ];

  const resources = [
    { label: "Soil Analysis", href: "#" },
    { label: "Application Guide", href: "#" },
    { label: "Success Stories", href: "#" },
    { label: "Sustainability Report", href: "#" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img 
                src={countyLogo} 
                alt="County AgriTech Logo" 
                className="h-12 w-auto bg-white rounded-lg p-1"
              />
              <div>
                <h3 className="font-bold text-lg">County AgriTech</h3>
                <p className="text-sm text-primary-foreground/80">Together We Grow</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Bridging farming communities across Africa with world-class agricultural solutions 
              for sustainable productivity and prosperity.
            </p>
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium">Sustainable Agriculture Leader</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.label}>
                  <a 
                    href={product.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                  >
                    {product.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <div className="text-sm text-primary-foreground/80">
                  4, Lunzua Road, Rhodespark<br />
                  LUSAKA - ZAMBIA
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent flex-shrink-0" />
                <div className="text-sm text-primary-foreground/80">
                  +260 77 333 7774
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent flex-shrink-0" />
                <div className="text-sm text-primary-foreground/80">
                  info@countygroupzambia.com
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-semibold mb-2">Stay Updated</h4>
            <p className="text-primary-foreground/80 mb-6">
              Get the latest agricultural insights, product updates, and farming tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-accent"
              />
              <Button variant="accent" size="sm" className="px-6">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-primary-foreground/80">
              © 2024 County Agritech & Infra Limited. All rights reserved.
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Terms of Service
              </a>
              <div className="flex items-center gap-3">
                <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;