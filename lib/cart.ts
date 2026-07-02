import type { Size } from "./products";
import { getProduct } from "./products";

export interface CartLine {
  productId: string;
  size: Size;
  quantity: number;
}

export interface CartLineDetails extends CartLine {
  name: string;
  slug: string;
  unitPrice: number;
  lineTotal: number;
  stock: number;
}

export const CART_STORAGE_KEY = "md-cart";

export function resolveCartLines(lines: CartLine[]): CartLineDetails[] {
  return lines.flatMap((line) => {
    const product = getProduct(line.productId);
    const variant = product?.variants.find((v) => v.size === line.size);
    if (!product || !variant) return [];
    return [
      {
        ...line,
        name: product.name,
        slug: product.slug,
        unitPrice: variant.price,
        lineTotal: variant.price * line.quantity,
        stock: variant.stock,
      },
    ];
  });
}

export function cartSubtotal(lines: CartLineDetails[]): number {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0);
}

export function cartItemCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}
