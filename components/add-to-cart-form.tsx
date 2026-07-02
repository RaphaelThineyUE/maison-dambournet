"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { formatPrice, type Product } from "@/lib/products";

export function AddToCartForm({ product }: { product: Product }) {
  const { addItem } = useCart();
  const inStockVariants = product.variants.filter((v) => v.stock > 0);
  const [size, setSize] = useState(inStockVariants[0]?.size ?? product.variants[0].size);
  const [quantity, setQuantity] = useState(1);
  const [confirmation, setConfirmation] = useState(false);

  const variant = product.variants.find((v) => v.size === size) ?? product.variants[0];
  const outOfStock = inStockVariants.length === 0;
  const maxQuantity = Math.min(variant.stock, 10);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (variant.stock <= 0) return;
    addItem(product.id, size, quantity);
    setConfirmation(true);
    setTimeout(() => setConfirmation(false), 2000);
  }

  if (outOfStock) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-4 text-center">
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          Ce produit est actuellement épuisé.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="size" className="mb-1 block text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Format
          </label>
          <select
            id="size"
            value={size}
            onChange={(e) => {
              setSize(e.target.value as typeof size);
              setQuantity(1);
            }}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          >
            {product.variants.map((v) => (
              <option key={v.size} value={v.size} disabled={v.stock <= 0}>
                {v.size}
                {v.stock <= 0 ? " (épuisé)" : ` — ${formatPrice(v.price)}`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="mb-1 block text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Quantité
          </label>
          <input
            id="quantity"
            type="number"
            min={1}
            max={maxQuantity}
            value={quantity}
            onChange={(e) => {
              const next = Number(e.target.value);
              setQuantity(Math.min(Math.max(next || 1, 1), maxQuantity));
            }}
            className="w-20 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          />
        </div>

        <button
          type="submit"
          className="rounded-full bg-black px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Ajouter au panier — {formatPrice(variant.price * quantity)}
        </button>
      </div>

      <p aria-live="polite" className="mt-3 text-sm text-green-600 dark:text-green-400">
        {confirmation ? "Ajouté au panier ✓" : ""}
      </p>
    </form>
  );
}
