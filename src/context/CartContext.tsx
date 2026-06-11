import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from "react";
import type { ApiProduct } from "@/api/types/product";

const STORAGE_KEY = "bj-cart";

export interface CartItem {
  id: number;
  name: string;
  imageUrl: string | null;
  price: number | null;
  priceFormatted: string | null;
  sku: string | null;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (product: ApiProduct, imageUrl: string | null) => void;
  removeItem: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

type CartAction =
  | { type: "ADD"; product: ApiProduct; imageUrl: string | null }
  | { type: "REMOVE"; id: number }
  | { type: "UPDATE_QTY"; id: number; qty: number }
  | { type: "CLEAR" };

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD": {
      const existing = state.find((i) => i.id === action.product.id);
      if (existing) {
        return state.map((i) =>
          i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...state,
        {
          id: action.product.id,
          name: action.product.name ?? "Producto",
          imageUrl: action.imageUrl,
          price: action.product.price ? Number(action.product.price.amount) : null,
          priceFormatted: action.product.price?.formatted ?? null,
          sku: action.product.sku,
          quantity: 1,
        },
      ];
    }
    case "REMOVE":
      return state.filter((i) => i.id !== action.id);
    case "UPDATE_QTY":
      if (action.qty < 1) return state.filter((i) => i.id !== action.id);
      return state.map((i) =>
        i.id === action.id ? { ...i, quantity: action.qty } : i
      );
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

function loadFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

const CartCtx = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadFromStorage);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal  = items.reduce((sum, i) => sum + (i.price ?? 0) * i.quantity, 0);

  return (
    <CartCtx.Provider
      value={{
        items,
        itemCount,
        subtotal,
        isOpen,
        addItem:    (product, imageUrl) => dispatch({ type: "ADD", product, imageUrl }),
        removeItem: (id)               => dispatch({ type: "REMOVE", id }),
        updateQty:  (id, qty)          => dispatch({ type: "UPDATE_QTY", id, qty }),
        clearCart:  ()                 => dispatch({ type: "CLEAR" }),
        openCart:   ()                 => setIsOpen(true),
        closeCart:  ()                 => setIsOpen(false),
      }}
    >
      {children}
    </CartCtx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
