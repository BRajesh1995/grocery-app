import { create } from "zustand";
import { CartItem, Product } from "../types";

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>((set, get) => {
  // Load initial cart from localStorage
  const savedCart = localStorage.getItem("nectar_cart");
  const initialItems = savedCart ? JSON.parse(savedCart) : [];

  const saveToStorage = (items: CartItem[]) => {
    localStorage.setItem("nectar_cart", JSON.stringify(items));
  };

  return {
    items: initialItems,

    addItem: (product: Product, quantity = 1) => {
      set((state) => {
        const existingItemIndex = state.items.findIndex(
          (item) => item.product.id === product.id
        );

        let newItems;
        if (existingItemIndex > -1) {
          newItems = [...state.items];
          newItems[existingItemIndex].quantity += quantity;
        } else {
          newItems = [...state.items, { product, quantity }];
        }

        saveToStorage(newItems);
        return { items: newItems };
      });
    },

    removeItem: (productId: string) => {
      set((state) => {
        const newItems = state.items.filter((item) => item.product.id !== productId);
        saveToStorage(newItems);
        return { items: newItems };
      });
    },

    updateQuantity: (productId: string, quantity: number) => {
      if (quantity <= 0) {
        get().removeItem(productId);
        return;
      }
      set((state) => {
        const newItems = state.items.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        );
        saveToStorage(newItems);
        return { items: newItems };
      });
    },

    clearCart: () => {
      localStorage.removeItem("nectar_cart");
      set({ items: [] });
    },

    getTotalPrice: () => {
      return get().items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
    },

    getTotalItems: () => {
      return get().items.reduce((sum, item) => sum + item.quantity, 0);
    }
  };
});
