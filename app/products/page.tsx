import Link from "next/link";
import { products, formatPrice } from "@/lib/products";
import { CartLink } from "@/components/cart-link";

export const metadata = {
  title: "Nos vinaigrettes — Maison Dambournet",
  description: "Découvrez notre gamme de vinaigrettes artisanales.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-6 py-5">
        <Link href="/" className="text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors">
          ← Maison Dambournet
        </Link>
        <CartLink />
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Nos vinaigrettes
        </h1>
        <p className="mb-12 text-zinc-500 dark:text-zinc-400">
          Fabriquées à la main, en petites séries.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {products.map((product) => {
            const lowestPrice = Math.min(...product.variants.map((v) => v.price));
            const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group block rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="mb-4 flex h-40 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
                  <span className="text-5xl">🫙</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-lg font-semibold text-black dark:text-zinc-50 group-hover:underline">
                  {product.name}
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-black dark:text-zinc-50">
                    À partir de {formatPrice(lowestPrice)}
                  </span>
                  <span className={`text-xs ${totalStock > 0 ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>
                    {totalStock > 0 ? `${totalStock} en stock` : "Épuisé"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
