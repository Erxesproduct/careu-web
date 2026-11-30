import { money, products } from "./catalog.ts";

export interface CartItem {
  id: string;
  quantity: number;
}
export const MAX_QUANTITY = 10;
export const CART_KEY = "careu-preview-cart-v2";
export const FAVORITES_KEY = "careu-preview-favorites-v2";

export function parseCart(value: string | null): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(value ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    return parsed
      .filter((item): item is CartItem => {
        if (
          typeof item !== "object" ||
          item === null ||
          !("id" in item) ||
          !("quantity" in item)
        )
          return false;
        if (
          typeof item.id !== "string" ||
          !products.some((product) => product.id === item.id) ||
          seen.has(item.id)
        )
          return false;
        if (
          typeof item.quantity !== "number" ||
          !Number.isInteger(item.quantity) ||
          item.quantity < 1 ||
          item.quantity > MAX_QUANTITY
        )
          return false;
        seen.add(item.id);
        return true;
      })
      .map((item) => ({ id: item.id, quantity: item.quantity }));
  } catch {
    return [];
  }
}

export function parseFavorites(value: string | null): string[] {
  try {
    const parsed: unknown = JSON.parse(value ?? "[]");
    return Array.isArray(parsed)
      ? products
          .filter((product) => parsed.includes(product.id))
          .map((product) => product.id)
      : [];
  } catch {
    return [];
  }
}

export function changeQuantity(
  cart: readonly CartItem[],
  id: string,
  delta: number,
): CartItem[] {
  if (
    !products.some((product) => product.id === id) ||
    !Number.isInteger(delta)
  )
    return [...cart];
  const current = cart.find((item) => item.id === id);
  const quantity = Math.min(MAX_QUANTITY, (current?.quantity ?? 0) + delta);
  if (quantity <= 0) return cart.filter((item) => item.id !== id);
  return current
    ? cart.map((item) => (item.id === id ? { id, quantity } : item))
    : [...cart, { id, quantity }];
}

export function cartSubtotal(cart: readonly CartItem[]): number {
  return cart.reduce(
    (sum, item) =>
      sum +
      (products.find((product) => product.id === item.id)?.price ?? 0) *
        item.quantity,
    0,
  );
}

export function buildInquiry(cart: readonly CartItem[], area: string): string {
  const lines = cart.flatMap((item) => {
    const product = products.find((product) => product.id === item.id);
    return product
      ? [
          `• ${product.name} × ${item.quantity} — ${money(product.price * item.quantity)} (жишээ үнэ)`,
        ]
      : [];
  });
  return [
    "Care U — сонголтын лавлагаа",
    "Эдгээр нь сайтын загвар бүтээгдэхүүн. Ижил төрлийн бодит бүтээгдэхүүн, үнэ, нөөцийг лавлах хүсэлтэй байна.",
    ...lines,
    `Бүтээгдэхүүний жишээ дүн: ${money(cartSubtotal(cart))}`,
    `Хүргүүлэхийг хүссэн бүс: ${area || "Зөвлөхтэй тохирох"}`,
    "Хүргэлтийн боломж, төлбөр болон эцсийн үнийг лавлан тохирно.",
    "Энэ нь захиалга, төлбөрийн баталгаа эсвэл eBarimt биш.",
  ].join("\n");
}
