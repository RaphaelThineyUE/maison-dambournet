"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { cartSubtotal, resolveCartLines } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

const emptyDetails: ShippingDetails = {
  fullName: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  country: "France",
};

export default function CheckoutPage() {
  const { lines, clearCart } = useCart();
  const details = resolveCartLines(lines);
  const subtotal = cartSubtotal(details);

  const [form, setForm] = useState<ShippingDetails>(emptyDetails);
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingDetails, string>>>({});
  const [order, setOrder] = useState<{ id: string; total: number } | null>(null);

  function updateField(field: keyof ShippingDetails, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof ShippingDetails, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Nom requis";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Email invalide";
    if (!form.address.trim()) nextErrors.address = "Adresse requise";
    if (!form.city.trim()) nextErrors.city = "Ville requise";
    if (!/^\d{4,10}$/.test(form.postalCode.trim())) nextErrors.postalCode = "Code postal invalide";
    if (!form.country.trim()) nextErrors.country = "Pays requis";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (details.length === 0) return;
    if (!validate()) return;

    const id = `MD-${Date.now().toString(36).toUpperCase()}`;
    setOrder({ id, total: subtotal });
    clearCart();
  }

  if (order) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black">
        <main className="mx-auto max-w-lg px-6 py-24 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-green-600 dark:text-green-400">
            Commande confirmée
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Merci, {form.fullName.split(" ")[0]} !
          </h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            Votre commande <span className="font-mono font-medium">{order.id}</span>{" "}
            d&apos;un montant de {formatPrice(order.total)} a bien été enregistrée. Une
            confirmation sera envoyée à {form.email}.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-full bg-black px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Continuer nos achats
          </Link>
        </main>
      </div>
    );
  }

  if (details.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black">
        <main className="mx-auto max-w-lg px-6 py-24 text-center">
          <p className="text-zinc-500 dark:text-zinc-400">Votre panier est vide.</p>
          <Link
            href="/products"
            className="mt-4 inline-block text-sm font-medium text-black underline dark:text-zinc-50"
          >
            Découvrir nos vinaigrettes
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-6 py-5">
        <Link
          href="/cart"
          className="text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
        >
          ← Panier
        </Link>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Paiement
        </h1>

        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Contact & livraison
            </h2>

            <Field label="Nom complet" error={errors.fullName}>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                className={inputClass(!!errors.fullName)}
                autoComplete="name"
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={inputClass(!!errors.email)}
                autoComplete="email"
              />
            </Field>

            <Field label="Adresse" error={errors.address}>
              <input
                type="text"
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                className={inputClass(!!errors.address)}
                autoComplete="street-address"
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Ville" error={errors.city}>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className={inputClass(!!errors.city)}
                  autoComplete="address-level2"
                />
              </Field>

              <Field label="Code postal" error={errors.postalCode}>
                <input
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => updateField("postalCode", e.target.value)}
                  className={inputClass(!!errors.postalCode)}
                  autoComplete="postal-code"
                />
              </Field>
            </div>

            <Field label="Pays" error={errors.country}>
              <input
                type="text"
                value={form.country}
                onChange={(e) => updateField("country", e.target.value)}
                className={inputClass(!!errors.country)}
                autoComplete="country-name"
              />
            </Field>

            <button
              type="submit"
              className="mt-4 w-full rounded-full bg-black px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Confirmer la commande — {formatPrice(subtotal)}
            </button>
          </form>

          <aside className="h-fit rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Récapitulatif
            </h2>
            <div className="space-y-3">
              {details.map((line) => (
                <div key={`${line.productId}-${line.size}`} className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {line.name} ({line.size}) × {line.quantity}
                  </span>
                  <span className="font-medium text-black dark:text-zinc-50">
                    {formatPrice(line.lineTotal)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800">
              <span className="font-medium text-black dark:text-zinc-50">Total</span>
              <span className="font-semibold text-black dark:text-zinc-50">
                {formatPrice(subtotal)}
              </span>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-lg border px-3 py-2 text-sm text-black dark:bg-zinc-900 dark:text-zinc-50 ${
    hasError
      ? "border-red-400 dark:border-red-500"
      : "border-zinc-300 dark:border-zinc-700"
  }`;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
