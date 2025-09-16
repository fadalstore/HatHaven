import HeroSection from "@/components/hero-section";
import ProductCard from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Leaf, HandHeart, Recycle, Award } from "lucide-react";
import type { Hat } from "@shared/schema";

export default function Home() {
  const { data: hats, isLoading } = useQuery<Hat[]>({
    queryKey: ['/api/hats'],
  });

  const featuredHats = hats?.filter(hat => hat.featured === 1) || [];
  const recentHats = hats?.slice(0, 4) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Collection */}
      {featuredHats.length > 0 && (
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold mb-4" data-testid="text-featured-title">
                Featured Collection
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-featured-description">
                Handpicked pieces that represent the pinnacle of our craftsmanship.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-96 w-full" />
                ))
              ) : (
                featuredHats.map((hat) => (
                  <ProductCard key={hat.id} hat={hat} />
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* Recent Additions */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4" data-testid="text-recent-title">
              Recent Additions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-recent-description">
              Discover our latest creations, each piece crafted with the same dedication to excellence.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-testid="recent-hats-grid">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-96 w-full" />
              ))
            ) : (
              recentHats.map((hat) => (
                <ProductCard key={hat.id} hat={hat} />
              ))
            )}
          </div>
          <div className="text-center mt-12">
            <Link href="/gallery">
              <Button 
                variant="outline" 
                size="lg"
                data-testid="button-view-all"
              >
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Craftsmanship Values */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4" data-testid="text-values-title">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-values-description">
              Every hat we create reflects our commitment to sustainability, craftsmanship, and ethical practices.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4" data-testid="value-sustainable">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Sustainable Materials</h3>
              <p className="text-muted-foreground">
                Ethically sourced wool, organic cotton, and recycled fibers from certified suppliers.
              </p>
            </div>
            <div className="text-center space-y-4" data-testid="value-handcrafted">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <HandHeart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Fair Trade</h3>
              <p className="text-muted-foreground">
                Supporting artisan communities through fair wages and long-term partnerships.
              </p>
            </div>
            <div className="text-center space-y-4" data-testid="value-zero-waste">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Recycle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Zero Waste</h3>
              <p className="text-muted-foreground">
                Minimal waste production with all scraps repurposed or recycled into new products.
              </p>
            </div>
            <div className="text-center space-y-4" data-testid="value-quality">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Quality Assured</h3>
              <p className="text-muted-foreground">
                Each hat undergoes rigorous quality control to ensure lasting durability and comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4" data-testid="text-newsletter-title">
            Stay in Style
          </h2>
          <p className="text-xl mb-8 opacity-90" data-testid="text-newsletter-description">
            Subscribe to our newsletter for exclusive access to new collections, artisan stories, and special offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 bg-background border-border text-foreground"
              data-testid="input-newsletter-email"
            />
            <Button 
              variant="secondary"
              size="lg"
              data-testid="button-newsletter-subscribe"
            >
              Subscribe
            </Button>
          </div>
          <p className="text-sm mt-4 opacity-75" data-testid="text-newsletter-privacy">
            No spam, unsubscribe at any time. Your privacy is important to us.
          </p>
        </div>
      </section>
    </div>
  );
}
