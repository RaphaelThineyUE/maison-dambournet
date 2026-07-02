"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Size } from "@/lib/products";
import { CART_STORAGE_KEY, cartItemCount, type CartLine } from "@/lib/cart";

type Listener = () => void;

const listeners = new Set<Listener>();
const emptyLines: CartLine[] = [];
let cachedLines: CartLine[] | null = null;

function readLinesFromStorage(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartLine[]) : [];
  } catch {
    return [];
  }
}

function getSnapshot(): CartLine[] {
  if (cachedLines === null) cachedLines = readLinesFromStorage();
  return cachedLines;
}

function getServerSnapshot(): CartLine[] {
  return emptyLines;
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setLines(updater: (prev: CartLine[]) => CartLine[]) {
  cachedLines = updater(getSnapshot());
  if (typeof window !== "undefined") {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cachedLines));
  }
  listeners.forEach((listener) => listener());
}

export function useCart() {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addItem = useCallback((productId: string, size: Size, quantity: number) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === productId && l.size === size);
      if (existing) {
        return prev.map((l) =>
          l.productId === productId && l.size === size
            ? { ...l, quantity: l.quantity + quantity }
            : l
        );
      }
      return [...prev, { productId, size, quantity }];
    });
  }, []);

  const updateQuantity = useCallback((productId: string, size: Size, quantity: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.productId === productId && l.size === size ? { ...l, quantity } : l))
        .filter((l) => l.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((productId: string, size: Size) => {
    setLines((prev) => prev.filter((l) => !(l.productId === productId && l.size === size)));
  }, []);

  const clearCart = useCallback(() => setLines(() => []), []);

  return {
    lines,
    itemCount: cartItemCount(lines),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
