"use client";

import React, { createContext, useContext, useState, useSyncExternalStore } from "react";
import { products, type Product } from "@/lib/products";
import { site } from "@/lib/site";

export type CartItem = {
  slug: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addItem: (slug: string, quantity?: number) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  getProduct: (slug: string) => Product | undefined;
  whatsappCheckoutUrl: string;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "dnest_cart_v1";
const CART_EVENT = "dnest-cart-change";

function readCartSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribeCart(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function writeCart(items: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage errors
  }
}

function parseCart(raw: string): CartItem[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.slug === "string" &&
        typeof item?.quantity === "number" &&
        item.quantity > 0 &&
        products.some((p) => p.slug === item.slug),
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const rawCart = useSyncExternalStore(
    subscribeCart,
    readCartSnapshot,
    () => "[]",
  );
  const items = parseCart(rawCart);

  const getProduct = (slug: string) => products.find((p) => p.slug === slug);

  const addItem = (slug: string, quantity = 1) => {
    const existing = items.find((i) => i.slug === slug);
    const next = existing
      ? items.map((i) =>
          i.slug === slug ? { ...i, quantity: i.quantity + quantity } : i,
        )
      : [...items, { slug, quantity }];
    writeCart(next);
    setIsCartOpen(true);
  };

  const removeItem = (slug: string) => {
    writeCart(items.filter((i) => i.slug !== slug));
  };

  const updateQuantity = (slug: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(slug);
      return;
    }
    writeCart(items.map((i) => (i.slug === slug ? { ...i, quantity } : i)));
  };

  const clearCart = () => writeCart([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => {
    const product = getProduct(item.slug);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const whatsappCheckoutUrl = (() => {
    if (items.length === 0) return site.catalogUrl;
    const lines = items
      .map((item) => {
        const product = getProduct(item.slug);
        if (!product) return null;
        return `• ${product.name} (${product.weight}) × ${item.quantity} — ₹${(
          product.price * item.quantity
        ).toLocaleString("en-IN")}`;
      })
      .filter(Boolean)
      .join("\n");
    const message = `Hi D'nest! I'd like to order:\n${lines}\n\nTotal: ₹${subtotal.toLocaleString("en-IN")}`;
    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
  })();

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        getProduct,
        whatsappCheckoutUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
