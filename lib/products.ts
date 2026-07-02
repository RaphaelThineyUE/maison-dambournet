export type Size = "250ml" | "500ml" | "1L";

export interface ProductVariant {
  size: Size;
  price: number; // in euros, e.g. 9.90
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  ingredients: string[];
  variants: ProductVariant[];
  tags: string[];
  imageAlt: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Classique Vinaigrette",
    slug: "classique-vinaigrette",
    description: "Notre vinaigrette signature — moutarde de Dijon, vinaigre de vin rouge, huile d'olive extra vierge.",
    longDescription:
      "La recette fondatrice de Maison Dambournet. Une vinaigrette équilibrée entre l'acidité du vinaigre de vin rouge et la rondeur de l'huile d'olive extra vierge, relevée d'une touche de moutarde de Dijon qui lie l'ensemble. Idéale sur toutes les salades vertes.",
    ingredients: ["Huile d'olive extra vierge", "Vinaigre de vin rouge", "Moutarde de Dijon", "Échalote", "Sel", "Poivre noir"],
    variants: [
      { size: "250ml", price: 7.9, stock: 42 },
      { size: "500ml", price: 13.5, stock: 28 },
      { size: "1L", price: 22.0, stock: 10 },
    ],
    tags: ["classique", "sans gluten", "vegan"],
    imageAlt: "Bouteille de Classique Vinaigrette Maison Dambournet",
  },
  {
    id: "2",
    name: "Citron & Herbes",
    slug: "citron-herbes",
    description: "Fraîcheur du citron, basilic et ciboulette. Parfaite sur les salades de légumes rôtis.",
    longDescription:
      "Une vinaigrette lumineuse qui marie le jus de citron pressé à la main avec un bouquet d'herbes fraîches — basilic, ciboulette et persil plat. Légère en bouche, elle sublime aussi bien les salades vertes que les légumes rôtis tièdes.",
    ingredients: ["Huile d'olive extra vierge", "Jus de citron", "Basilic", "Ciboulette", "Persil plat", "Ail", "Sel"],
    variants: [
      { size: "250ml", price: 8.5, stock: 35 },
      { size: "500ml", price: 14.9, stock: 20 },
      { size: "1L", price: 24.0, stock: 8 },
    ],
    tags: ["fraîche", "herbes", "sans gluten", "vegan"],
    imageAlt: "Bouteille de Citron & Herbes Maison Dambournet",
  },
  {
    id: "3",
    name: "Balsamique Réduit",
    slug: "balsamique-reduit",
    description: "Vinaigre balsamique de Modène réduit, miel d'acacia et huile de noix.",
    longDescription:
      "Un balsamique de Modène IGP réduit lentement pour concentrer ses arômes, marié à l'huile de noix du Périgord et adouci d'un filet de miel d'acacia. Une vinaigrette généreuse pour les salades d'automne, les roquettes et les chèvres chauds.",
    ingredients: ["Huile de noix", "Vinaigre balsamique de Modène IGP", "Miel d'acacia", "Sel"],
    variants: [
      { size: "250ml", price: 9.9, stock: 30 },
      { size: "500ml", price: 17.5, stock: 15 },
      { size: "1L", price: 28.0, stock: 5 },
    ],
    tags: ["premium", "automne", "sans gluten"],
    imageAlt: "Bouteille de Balsamique Réduit Maison Dambournet",
  },
  {
    id: "4",
    name: "Tahini & Citron",
    slug: "tahini-citron",
    description: "Sésame complet, citron, ail et cumin. Une vinaigrette crémeuse d'inspiration levantine.",
    longDescription:
      "Inspirée de la cuisine du Levant, cette vinaigrette crémeuse à base de tahini (purée de sésame complet) est équilibrée par le citron et relevée d'un soupçon de cumin et d'ail. Sublime les falafels, les légumes grillés et les salades de pois chiches.",
    ingredients: ["Tahini (purée de sésame complet)", "Jus de citron", "Ail", "Cumin", "Eau", "Sel"],
    variants: [
      { size: "250ml", price: 8.9, stock: 22 },
      { size: "500ml", price: 15.9, stock: 12 },
    ],
    tags: ["crémeuse", "levantine", "sans gluten", "vegan"],
    imageAlt: "Bouteille de Tahini & Citron Maison Dambournet",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number): string {
  return price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
}
