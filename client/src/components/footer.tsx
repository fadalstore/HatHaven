import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const collectionLinks = [
    "Fedoras",
    "Panama Hats", 
    "Beanies",
    "Baseball Caps",
    "Limited Editions"
  ];

  const customerCareLinks = [
    "Size Guide",
    "Care Instructions",
    "Returns & Exchanges", 
    "Shipping Info",
    "Contact Us"
  ];

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="text-2xl font-serif font-bold" data-testid="text-footer-brand">
              Artisan Crown
            </div>
            <p className="text-background/80 leading-relaxed" data-testid="text-footer-description">
              Crafting premium headwear with passion, precision, and respect for traditional artisanship.
            </p>
            <div className="flex space-x-4">
              <button 
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
                data-testid="button-social-instagram"
              >
                <Instagram className="h-5 w-5" />
              </button>
              <button 
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
                data-testid="button-social-facebook"
              >
                <Facebook className="h-5 w-5" />
              </button>
              <button 
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
                data-testid="button-social-twitter"
              >
                <Twitter className="h-5 w-5" />
              </button>
              <button 
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
                data-testid="button-social-youtube"
              >
                <Youtube className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4" data-testid="text-collection-title">Collection</h3>
            <ul className="space-y-2 text-background/80">
              {collectionLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-background transition-colors"
                    data-testid={`link-collection-${link.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4" data-testid="text-customer-care-title">Customer Care</h3>
            <ul className="space-y-2 text-background/80">
              {customerCareLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-background transition-colors"
                    data-testid={`link-customer-care-${link.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4" data-testid="text-contact-title">Contact</h3>
            <div className="space-y-3 text-background/80">
              <div className="flex items-start space-x-3" data-testid="text-contact-address">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>
                  123 Artisan Lane<br />
                  Craftsman District<br />
                  New York, NY 10001
                </span>
              </div>
              <div className="flex items-center space-x-3" data-testid="text-contact-phone">
                <Phone className="h-5 w-5" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3" data-testid="text-contact-email">
                <Mail className="h-5 w-5" />
                <span>hello@artisancrown.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-12 pt-8 text-center text-background/80">
          <p data-testid="text-copyright">
            &copy; 2024 Artisan Crown. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
