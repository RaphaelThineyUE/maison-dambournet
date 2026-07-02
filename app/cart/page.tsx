"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { cartSubtotal, resolveCartLines } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { lines, updateQuantity, removeItem } = useCart();
  const details = resolveCartLines(lines);
  const subtotal = cartSubtotal(details);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-6 py-5">
        <Link
          href="/products"
          className="text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
        >
          ← Nos vinaigrettes
        </Link>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Panier
        </h1>

        {details.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
            <p className="text-zinc-500 dark:text-zinc-400">Votre panier est vide.</p>
            <Link
              href="/products"
              className="mt-4 inline-block text-sm font-medium text-black underline dark:text-zinc-50"
            >
              Découvrir nos vinaigrettes
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {details.map((line) => (
                <div
                  key={`${line.productId}-${line.size}`}
                  className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${line.productId}`}
                      className="font-medium text-black hover:underline dark:text-zinc-50"
                    >
                      {line.name}
                    </Link>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {line.size} · {formatPrice(line.unitPrice)} / unité
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={line.stock}
                      value={line.quantity}
                      aria-label={`Quantité pour ${line.name} ${line.size}`}
                      onChange={(e) => {
                        const next = Number(e.target.value);
                        updateQuantity(
                          line.productId,
                          line.size,
                          Math.min(Math.max(next || 1, 1), line.stock)
                        );
                      }}
                      className="w-16 rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                    />
                    <span className="w-24 text-right font-medium text-black dark:text-zinc-50">
                      {formatPrice(line.lineTotal)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(line.productId, line.size)}
                      className="text-sm text-zinc-400 hover:text-red-500"
                      aria-label={`Retirer ${line.name} ${line.size} du panier`}
                    >
                      Retirer
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <span className="text-lg font-medium text-black dark:text-zinc-50">Sous-total</span>
              <span className="text-lg font-semibold text-black dark:text-zinc-50">
                {formatPrice(subtotal)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="mt-6 block w-full rounded-full bg-black px-8 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Passer commande →
            </Link>
          </>
        )}
      </main>
    </div>
  );
}
