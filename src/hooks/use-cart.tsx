"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { CartItem, CartState } from "@/types";

// ============================================================
// Cart Actions
// ============================================================

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; quantity: number } }
  | { type: "REMOVE_ITEM"; payload: { productId: string } }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartState };

// ============================================================
// Cart Reducer
// ============================================================

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingIndex = state.items.findIndex(
        (item) => item.product_id === action.payload.product_id
      );

      if (existingIndex >= 0) {
        const updatedItems = [...state.items];
        const existing = updatedItems[existingIndex];
        const newQty = Math.max(
          existing.quantity + action.payload.quantity,
          action.payload.moq
        );
        updatedItems[existingIndex] = { ...existing, quantity: newQty };

        return {
          items: updatedItems,
          itemCount: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
          subtotal: updatedItems.reduce(
            (sum, item) => sum + item.unit_price * item.quantity,
            0
          ),
        };
      }

      const newItems = [...state.items, action.payload];
      return {
        items: newItems,
        itemCount: newItems.reduce((sum, item) => sum + item.quantity, 0),
        subtotal: newItems.reduce(
          (sum, item) => sum + item.unit_price * item.quantity,
          0
        ),
      };
    }

    case "UPDATE_QUANTITY": {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        const filteredItems = state.items.filter(
          (item) => item.product_id !== productId
        );
        return {
          items: filteredItems,
          itemCount: filteredItems.reduce((sum, item) => sum + item.quantity, 0),
          subtotal: filteredItems.reduce(
            (sum, item) => sum + item.unit_price * item.quantity,
            0
          ),
        };
      }

      const updatedItems = state.items.map((item) =>
        item.product_id === productId
          ? { ...item, quantity: Math.max(quantity, item.moq) }
          : item
      );

      return {
        items: updatedItems,
        itemCount: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
        subtotal: updatedItems.reduce(
          (sum, item) => sum + item.unit_price * item.quantity,
          0
        ),
      };
    }

    case "REMOVE_ITEM": {
      const filteredItems = state.items.filter(
        (item) => item.product_id !== action.payload.productId
      );
      return {
        items: filteredItems,
        itemCount: filteredItems.reduce((sum, item) => sum + item.quantity, 0),
        subtotal: filteredItems.reduce(
          (sum, item) => sum + item.unit_price * item.quantity,
          0
        ),
      };
    }

    case "CLEAR_CART":
      return { items: [], itemCount: 0, subtotal: 0 };

    case "LOAD_CART":
      return action.payload;

    default:
      return state;
  }
}

// ============================================================
// Cart Context
// ============================================================

interface CartContextType extends CartState {
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "ne-cart";

function loadCartFromStorage(): CartState {
  if (typeof window === "undefined") {
    return { items: [], itemCount: 0, subtotal: 0 };
  }

  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Ignore parse errors
  }

  return { items: [], itemCount: 0, subtotal: 0 };
}

function saveCartToStorage(state: CartState): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    itemCount: 0,
    subtotal: 0,
  });

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = loadCartFromStorage();
    if (savedCart.items.length > 0) {
      dispatch({ type: "LOAD_CART", payload: savedCart });
    }
  }, []);

  // Save cart to localStorage on change
  useEffect(() => {
    if (state.items.length > 0 || state.itemCount > 0) {
      saveCartToStorage(state);
    }
  }, [state.items, state.itemCount, state.subtotal]);

  const addItem = useCallback((item: CartItem) => {
    dispatch({ type: "ADD_ITEM", payload: item });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      dispatch({
        type: "UPDATE_QUANTITY",
        payload: { productId, quantity },
      });
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { productId } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
    localStorage.removeItem(CART_STORAGE_KEY);
  }, []);

  return (
    <CartContext.Provider
      value={{
        ...state,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
