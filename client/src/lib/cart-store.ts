import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Hat } from '@shared/schema';

interface CartItem extends Hat {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (hat: Hat, size?: string, color?: string) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (hat: Hat, size?: string, color?: string) => {
        set((state) => {
          const existingItem = state.items.find(
            item => item.id === hat.id && 
                   item.selectedSize === size && 
                   item.selectedColor === color
          );
          
          if (existingItem) {
            return {
              items: state.items.map(item =>
                item.id === hat.id && 
                item.selectedSize === size && 
                item.selectedColor === color
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              )
            };
          } else {
            return {
              items: [...state.items, { 
                ...hat, 
                quantity: 1, 
                selectedSize: size, 
                selectedColor: color 
              }]
            };
          }
        });
      },
      
      removeItem: (id: string) => {
        set((state) => ({
          items: state.items.filter(item => 
            !(item.id === id)
          )
        }));
      },
      
      updateQuantity: (id: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        
        set((state) => ({
          items: state.items.map(item =>
            item.id === id ? { ...item, quantity } : item
          )
        }));
      },
      
      clearCart: () => {
        set({ items: [] });
      },
      
      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => 
          total + (parseFloat(item.price) * item.quantity), 0
        );
      }
    }),
    {
      name: 'cart-storage',
    }
  )
);
