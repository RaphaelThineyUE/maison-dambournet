import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, formatPrice } from "@/lib/products";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Produit introuvable" };
  return {
    title: `${product.name} — Maison Dambournet`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b border-zinc-200 dark:border-zinc-800 px-6 py-5">
        <Link
          href="/products"
          className="text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
        >
          ← Nos vinaigrettes
        </Link>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="flex h-80 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800 lg:h-full lg:min-h-[400px]">
            <span className="text-8xl">🫙</span>
          </div>

          {/* Info */}
          <div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
              {product.name}
            </h1>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400 leading-7">
              {product.longDescription}
            </p>

            {/* Variants */}
            <div className="mt-8">
              <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-3">
                Formats & prix
              </h2>
              <div className="space-y-2">
                {product.variants.map((variant) => (
                  <div
                    key={variant.size}
                    className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-black dark:text-zinc-50">{variant.size}</span>
                      <span className={`text-xs ${variant.stock > 0 ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>
                        {variant.stock > 0 ? `${variant.stock} en stock` : "Épuisé"}
                      </span>
                    </div>
                    <span className="font-semibold text-black dark:text-zinc-50">
                      {formatPrice(variant.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ingredients */}
            <div className="mt-8">
              <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-3">
                Ingrédients
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {product.ingredients.join(", ")}.
              </p>
            </div>

            {/* CTA placeholder */}
            <div className="mt-8 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-4 text-center">
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                Commande en ligne bientôt disponible
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
