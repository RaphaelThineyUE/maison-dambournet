export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 text-center dark:bg-black">
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
        Maison Dambournet
      </p>
      <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
        The marketplace is coming soon.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        We&apos;re building something new. Check back shortly.
      </p>
    </div>
  );
}
