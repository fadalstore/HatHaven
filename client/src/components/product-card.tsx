import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Hat } from "@shared/schema";
import { useCartStore } from "@/lib/cart-store";

interface ProductCardProps {
  hat: Hat;
}

export default function ProductCard({ hat }: ProductCardProps) {
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(hat);
  };

  return (
    <Link href={`/hat/${hat.id}`}>
      <Card className="product-card bg-card rounded-xl shadow-sm overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300">
        <div className="relative">
          <img 
            src={hat.imageUrl} 
            alt={hat.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            data-testid={`img-product-${hat.id}`}
          />
          {hat.featured === 1 && (
            <Badge 
              className="absolute top-2 left-2 bg-primary text-primary-foreground"
              data-testid={`badge-featured-${hat.id}`}
            >
              Featured
            </Badge>
          )}
          {hat.inStock <= 5 && (
            <Badge 
              variant="destructive" 
              className="absolute top-2 right-2"
              data-testid={`badge-low-stock-${hat.id}`}
            >
              Only {hat.inStock} left
            </Badge>
          )}
        </div>
        <CardContent className="p-6">
          <h3 className="font-serif text-lg font-semibold mb-2" data-testid={`text-product-name-${hat.id}`}>
            {hat.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2" data-testid={`text-product-description-${hat.id}`}>
            {hat.description}
          </p>
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-primary" data-testid={`text-product-price-${hat.id}`}>
              ${hat.price}
            </span>
            <Button 
              onClick={handleAddToCart}
              size="sm"
              data-testid={`button-add-to-cart-${hat.id}`}
              className="hover:bg-primary/90 transition-colors"
            >
              Add to Cart
            </Button>
          </div>
          <div className="flex flex-wrap gap-1 mt-3">
            {hat.materials.slice(0, 2).map((material, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="text-xs"
                data-testid={`badge-material-${hat.id}-${index}`}
              >
                {material}
              </Badge>
            ))}
            {hat.materials.length > 2 && (
              <Badge 
                variant="secondary" 
                className="text-xs"
                data-testid={`badge-more-materials-${hat.id}`}
              >
                +{hat.materials.length - 2} more
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
