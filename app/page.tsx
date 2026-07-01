import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-cream)] px-6 text-center dark:bg-[var(--color-cream-dark)]">
      <Image
        src="/brand/wordmark.svg"
        alt="Maison Dambournet"
        width={320}
        height={80}
        className="brand-wordmark mb-8 h-auto w-64"
        priority
      />
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--color-ink)] dark:text-[var(--color-ink-light)] sm:text-5xl">
        The marketplace is coming soon.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-8 text-[var(--color-olive)] dark:text-[var(--color-mustard)]">
        We&apos;re building something new. Check back shortly.
      </p>
    </div>
  );
}
