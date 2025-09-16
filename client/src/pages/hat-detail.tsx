import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, Heart, Share2, Star, Shield, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import type { Hat } from "@shared/schema";

export default function HatDetail() {
  const { id } = useParams<{ id: string }>();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const { addItem } = useCartStore();
  const { toast } = useToast();

  const { data: hat, isLoading, error } = useQuery<Hat>({
    queryKey: ['/api/hats', id],
    enabled: !!id,
  });

  if (error) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <p className="text-destructive">Failed to load hat details</p>
            <Link href="/gallery">
              <Button className="mt-4">Back to Gallery</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 pb-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Skeleton className="aspect-square w-full" />
            <div className="space-y-6">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!hat) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">Hat not found</p>
            <Link href="/gallery">
              <Button className="mt-4">Back to Gallery</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (hat.sizes.length > 1 && !selectedSize) {
      toast({
        title: "Please select a size",
        description: "Choose a size before adding to cart",
        variant: "destructive",
      });
      return;
    }

    if (hat.colors.length > 1 && !selectedColor) {
      toast({
        title: "Please select a color", 
        description: "Choose a color before adding to cart",
        variant: "destructive",
      });
      return;
    }

    addItem(hat, selectedSize || hat.sizes[0], selectedColor || hat.colors[0]);
    toast({
      title: "Added to cart",
      description: `${hat.name} has been added to your cart`,
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/gallery">
            <Button variant="ghost" className="mb-4" data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Gallery
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <img 
              src={hat.imageUrl} 
              alt={hat.name}
              className="rounded-2xl shadow-lg w-full h-auto"
              data-testid="img-hat-main"
            />
            {hat.additionalImages.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {hat.additionalImages.map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`${hat.name} view ${index + 1}`}
                    className="rounded-lg shadow-md w-full h-20 object-cover cursor-pointer hover:opacity-75 transition-opacity"
                    data-testid={`img-hat-additional-${index}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-serif font-bold" data-testid="text-hat-name">
                  {hat.name}
                </h1>
                {hat.featured === 1 && (
                  <Badge className="bg-accent text-accent-foreground" data-testid="badge-featured">
                    Featured
                  </Badge>
                )}
              </div>
              <p className="text-2xl font-bold text-primary mb-4" data-testid="text-hat-price">
                ${hat.price}
              </p>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-hat-description">
                {hat.description}
              </p>
            </div>

            {/* Size Selection */}
            {hat.sizes.length > 1 && (
              <div className="space-y-2">
                <label className="block text-sm font-medium" data-testid="label-size">Size</label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger data-testid="select-size">
                    <SelectValue placeholder="Select a size" />
                  </SelectTrigger>
                  <SelectContent>
                    {hat.sizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Color Selection */}
            {hat.colors.length > 1 && (
              <div className="space-y-2">
                <label className="block text-sm font-medium" data-testid="label-color">Color</label>
                <div className="flex flex-wrap gap-2">
                  {hat.colors.map((color) => (
                    <Button
                      key={color}
                      variant={selectedColor === color ? "default" : "outline"}
                      onClick={() => setSelectedColor(color)}
                      data-testid={`button-color-${color.toLowerCase()}`}
                      className="capitalize"
                    >
                      {color}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {hat.inStock > 0 ? (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600" data-testid="text-stock-status">
                    {hat.inStock > 10 ? "In Stock" : `Only ${hat.inStock} left`}
                  </span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-red-600" data-testid="text-stock-status">
                    Out of Stock
                  </span>
                </>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button 
                onClick={handleAddToCart}
                disabled={hat.inStock === 0}
                className="w-full"
                size="lg"
                data-testid="button-add-to-cart"
              >
                Add to Cart
              </Button>
              <div className="flex gap-4">
                <Button variant="outline" className="flex-1" data-testid="button-wishlist">
                  <Heart className="h-4 w-4 mr-2" />
                  Add to Wishlist
                </Button>
                <Button variant="outline" className="flex-1" data-testid="button-share">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <Separator />

            {/* Materials */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold" data-testid="text-materials-title">Materials</h3>
              <div className="flex flex-wrap gap-2">
                {hat.materials.map((material, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary"
                    data-testid={`badge-material-${index}`}
                  >
                    {material}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Product Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold" data-testid="text-features-title">Product Features</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2" data-testid="text-feature-handcrafted">
                  <Star className="h-4 w-4 text-accent" />
                  Handcrafted by skilled artisans
                </li>
                <li className="flex items-center gap-2" data-testid="text-feature-materials">
                  <Shield className="h-4 w-4 text-accent" />
                  Premium, ethically-sourced materials
                </li>
                <li className="flex items-center gap-2" data-testid="text-feature-shipping">
                  <Truck className="h-4 w-4 text-accent" />
                  Free shipping on orders over $200
                </li>
                <li className="flex items-center gap-2" data-testid="text-feature-returns">
                  <RotateCcw className="h-4 w-4 text-accent" />
                  30-day return policy
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
