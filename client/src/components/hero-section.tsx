import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Leaf, HandHeart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Hat } from "@shared/schema";

export default function HeroSection() {
  const { data: featuredHats } = useQuery<Hat[]>({
    queryKey: ['/api/hats/featured'],
  });

  const featuredHat = featuredHats?.[0];

  return (
    <section className="hero-gradient pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-serif font-bold leading-tight" data-testid="text-hero-title">
                Handcrafted
                <span className="text-primary"> Excellence</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-hero-description">
                Each hat tells a story of meticulous craftsmanship, premium materials, and timeless design. 
                Discover our collection of artisan-made headwear that defines sophisticated style.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/gallery">
                <Button 
                  size="lg" 
                  className="px-8 py-4"
                  data-testid="button-explore-collection"
                >
                  Explore Collection
                </Button>
              </Link>
              <Link href="/story">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="px-8 py-4"
                  data-testid="button-watch-story"
                >
                  Watch Our Story
                </Button>
              </Link>
            </div>
            <div className="flex items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2" data-testid="text-hero-feature-quality">
                <Star className="h-5 w-5 text-accent" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="text-hero-feature-sustainable">
                <Leaf className="h-5 w-5 text-accent" />
                <span>Sustainable Materials</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="text-hero-feature-handcrafted">
                <HandHeart className="h-5 w-5 text-accent" />
                <span>Handcrafted</span>
              </div>
            </div>
          </div>
          <div className="relative">
            {featuredHat && (
              <>
                <img 
                  src={featuredHat.imageUrl} 
                  alt={featuredHat.name}
                  className="rounded-2xl shadow-2xl w-full h-auto"
                  data-testid="img-hero-featured"
                />
                <Card className="absolute -bottom-6 -left-6 shadow-lg">
                  <CardContent className="p-6">
                    <div className="text-sm text-muted-foreground" data-testid="text-hero-featured-label">
                      Featured
                    </div>
                    <div className="font-serif font-semibold text-lg" data-testid="text-hero-featured-name">
                      {featuredHat.name}
                    </div>
                    <div className="text-primary font-medium" data-testid="text-hero-featured-price">
                      ${featuredHat.price}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
