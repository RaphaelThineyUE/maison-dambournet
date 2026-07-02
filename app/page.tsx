import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 text-center dark:bg-black">
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
        Maison Dambournet
      </p>
      <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
        Vinaigrettes artisanales
      </h1>
      <p className="mt-6 max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Fabriquées à la main, en petites séries, avec des ingrédients soigneusement sélectionnés.
      </p>
      <Link
        href="/products"
        className="mt-10 rounded-full bg-black px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        Découvrir nos vinaigrettes →
      </Link>
    </div>
  );
}
