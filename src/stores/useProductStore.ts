import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface Image {
  id: number;
  url: string;
  type: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

interface Shipping {
  weight_lbs: string | null;
  dimensions: {
    length: string | null;
    width: string | null;
    height: string | null;
  };
  origin: string;
  class: string;
}

interface CartItem {
  id: string;
  name: string;
  sku: string;
  slug: string;
  category: string;
  brand: string;
  status: string;
  visibility: string;
  short_description: string;
  full_description: string;
  price: string;
  sale_price: string | null;
  cost_price: string | null;
  quantity: number;
  stock_status: string;
  allow_backorders: number;
  min_order_quantity: number;
  max_order_quantity: number | null;
  shipping: Shipping;
  images: Image[];
  seo: any | null;
  tags: string[];
  variants: any[];
  created_at: string;
  updated_at: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(item.min_order_quantity, quantity) } : item
          ),
        })),
      clearCart: () => set({ items: [] }),
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          const price = Number(item.price);
          return total + price * item.quantity;
        }, 0);
      },
    }),
    {
      name: 'cart-storage', // Key used in localStorage
      storage: createJSONStorage(() => localStorage), // Use localStorage
    }
  )
);