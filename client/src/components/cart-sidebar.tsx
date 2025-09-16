import { useCartStore } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function CartSidebar() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 opacity-100"
        onClick={toggleCart}
        data-testid="cart-overlay"
      />
      
      {/* Sidebar */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-card shadow-2xl z-50 flex flex-col transform translate-x-0 transition-transform duration-300">
        <div className="p-6 border-b border-border">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-serif font-bold" data-testid="text-cart-title">
              Shopping Cart
            </h2>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={toggleCart}
              data-testid="button-close-cart"
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4" data-testid="cart-items">
            {items.length === 0 ? (
              <div className="text-center text-muted-foreground py-12" data-testid="cart-empty">
                <ShoppingBag className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">Your cart is empty</p>
                <p className="text-sm">Add some beautiful hats to get started!</p>
              </div>
            ) : (
              items.map((item) => (
                <div 
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex items-center space-x-4 p-4 border border-border rounded-lg"
                  data-testid={`cart-item-${item.id}`}
                >
                  <img 
                    src={item.imageUrl} 
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                    data-testid={`img-cart-item-${item.id}`}
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold" data-testid={`text-cart-item-name-${item.id}`}>
                      {item.name}
                    </h4>
                    <p className="text-muted-foreground text-sm" data-testid={`text-cart-item-price-${item.id}`}>
                      ${item.price}
                    </p>
                    {item.selectedSize && (
                      <p className="text-xs text-muted-foreground" data-testid={`text-cart-item-size-${item.id}`}>
                        Size: {item.selectedSize}
                      </p>
                    )}
                    {item.selectedColor && (
                      <p className="text-xs text-muted-foreground" data-testid={`text-cart-item-color-${item.id}`}>
                        Color: {item.selectedColor}
                      </p>
                    )}
                    <div className="flex items-center space-x-2 mt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        data-testid={`button-decrease-quantity-${item.id}`}
                        className="h-8 w-8 p-0"
                      >
                        -
                      </Button>
                      <Badge variant="secondary" data-testid={`text-cart-item-quantity-${item.id}`}>
                        {item.quantity}
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        data-testid={`button-increase-quantity-${item.id}`}
                        className="h-8 w-8 p-0"
                      >
                        +
                      </Button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(item.id)}
                    data-testid={`button-remove-item-${item.id}`}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
        
        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-muted">
            <div className="space-y-4">
              <div className="flex justify-between items-center font-semibold">
                <span data-testid="text-cart-total-label">Total:</span>
                <span data-testid="text-cart-total-amount">${totalPrice.toFixed(2)}</span>
              </div>
              <Button 
                className="w-full" 
                size="lg"
                data-testid="button-checkout"
              >
                Proceed to Checkout
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
