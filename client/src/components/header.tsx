import { Link, useLocation } from "wouter";
import { Search, User, ShoppingBag, Menu } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Header() {
  const [location] = useLocation();
  const { toggleCart, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  const navItems = [
    { href: "/gallery", label: "Collection" },
    { href: "/story", label: "Our Story" },
    { href: "/craftsmanship", label: "Craftsmanship" },
  ];

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-8">
            <Link href="/">
              <div className="text-2xl font-serif font-bold text-primary cursor-pointer" data-testid="logo">
                Artisan Crown
              </div>
            </Link>
            <nav className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a 
                    className={`transition-colors ${
                      location === item.href 
                        ? "text-foreground font-medium" 
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </a>
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              data-testid="button-search"
              className="text-muted-foreground hover:text-foreground"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              data-testid="button-user"
              className="text-muted-foreground hover:text-foreground"
            >
              <User className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={toggleCart}
              data-testid="button-cart"
              className="relative text-muted-foreground hover:text-foreground"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge 
                  variant="default" 
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs cart-count"
                  data-testid="text-cart-count"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              data-testid="button-menu"
              className="md:hidden text-muted-foreground hover:text-foreground"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
