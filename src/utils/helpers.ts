import { site } from "../data/site";

export function waLink(message: string): string {
  return `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(value: number): string {
  return `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;
}

export type Category = "semua" | "kambing" | "domba";

export interface CatalogItem {
  id: string;
  name: string;
  category: "kambing" | "domba";
  weightKg: number;
  ageMonths: number;
  price: number;
}

export function filterCatalog(
  items: CatalogItem[],
  category: Category,
): CatalogItem[] {
  return category === "semua"
    ? items
    : items.filter((item) => item.category === category);
}
