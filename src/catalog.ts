export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  size: string;
  image: string;
  color: string;
  tag?: string;
}

export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=100062973054225";
export const MESSENGER_URL = "https://m.me/100062973054225";
export const PHONE = "72729909";

// Design samples only. These are not a merchant-approved catalog or erxes import.
export const products: readonly Product[] = [
  {
    id: "sample-cleanser",
    name: "Зөөлөн цэвэрлэгч",
    subtitle: "GENTLE DAILY CLEANSER",
    category: "Цэвэрлэгээ",
    price: 28900,
    size: "150 мл",
    image: "/images/cleanser.jpg",
    color: "#eef0e8",
    tag: "Өдөр тутмын арчилгаа",
  },
  {
    id: "sample-serum",
    name: "Чийгшүүлэх серум",
    subtitle: "HYDRATING FACE SERUM",
    category: "Нүүр арчилгаа",
    price: 42900,
    size: "30 мл",
    image: "/images/serum.jpg",
    color: "#f2e9dc",
    tag: "Өөртөө зориулаарай",
  },
  {
    id: "sample-cream",
    name: "Өдөр тутмын тос",
    subtitle: "DAILY MOISTURE CREAM",
    category: "Нүүр арчилгаа",
    price: 35900,
    size: "50 мл",
    image: "/images/cream.jpg",
    color: "#e9edf1",
  },
  {
    id: "sample-body",
    name: "Биеийн арчилгааны багц",
    subtitle: "YOUR EVERYDAY RITUAL",
    category: "Бие арчилгаа",
    price: 58900,
    size: "Багц",
    image: "/images/body.jpg",
    color: "#eee4df",
    tag: "Бяцхан бэлэг",
  },
  {
    id: "sample-toner",
    name: "Нүүрний тонер",
    subtitle: "A FRESH START",
    category: "Нүүр арчилгаа",
    price: 31900,
    size: "150 мл",
    image: "/images/toner.jpg",
    color: "#e8ebdd",
  },
  {
    id: "sample-gift",
    name: "Халамжийн бэлгийн багц",
    subtitle: "A LITTLE CARE FOR YOU",
    category: "Бэлгийн багц",
    price: 72900,
    size: "Багц",
    image: "/images/gift.jpg",
    color: "#eae6ee",
  },
];

export const categories = [
  "Бүгд",
  "Нүүр арчилгаа",
  "Бие арчилгаа",
  "Цэвэрлэгээ",
  "Бэлгийн багц",
] as const;
export type Sort = "featured" | "price-asc" | "price-desc";

export function selectProducts(
  query: string,
  category: string,
  sort: Sort,
  favorites?: readonly string[],
): Product[] {
  const normalized = query.trim().toLocaleLowerCase("mn");
  return products
    .filter(
      (product) =>
        (category === "Бүгд" || product.category === category) &&
        (!favorites || favorites.includes(product.id)) &&
        `${product.name} ${product.subtitle} ${product.category}`
          .toLocaleLowerCase("mn")
          .includes(normalized),
    )
    .sort((a, b) =>
      sort === "price-asc"
        ? a.price - b.price
        : sort === "price-desc"
          ? b.price - a.price
          : 0,
    );
}

export function money(value: number): string {
  return `${new Intl.NumberFormat("mn-MN").format(value)} ₮`;
}
