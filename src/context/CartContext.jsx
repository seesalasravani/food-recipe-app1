// src/context/CartContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

// ── Reducer ──────────────────────────────────────────────────────
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };

    case "UPDATE_QTY":
      if (action.payload.qty <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i
        ),
      };

    case "CLEAR_CART":
      return { ...state, items: [] };

    case "TOGGLE_FAVORITE": {
      const isFav = state.favorites.some((f) => f.id === action.payload.id);
      return {
        ...state,
        favorites: isFav
          ? state.favorites.filter((f) => f.id !== action.payload.id)
          : [...state.favorites, action.payload],
      };
    }

    case "LOAD_STATE":
      return action.payload;

    default:
      return state;
  }
};

const initialState = { items: [], favorites: [] };

// ── Provider ─────────────────────────────────────────────────────
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem("foodAppCart");
      return saved ? JSON.parse(saved) : init;
    } catch {
      return init;
    }
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem("foodAppCart", JSON.stringify(state));
  }, [state]);

  // ── Helpers ─────────────────────────────────────────────────
  const addItem = (item) => dispatch({ type: "ADD_ITEM", payload: item });
  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });
  const updateQty = (id, qty) => dispatch({ type: "UPDATE_QTY", payload: { id, qty } });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });
  const toggleFavorite = (item) => dispatch({ type: "TOGGLE_FAVORITE", payload: item });
  const isFavorite = (id) => state.favorites.some((f) => f.id === id);
  const isInCart = (id) => state.items.some((i) => i.id === id);

  const cartTotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = state.items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        favorites: state.favorites,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        toggleFavorite,
        isFavorite,
        isInCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
