import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { catalog } from "../../data/catalog";
import {
  filterCatalog,
  formatRupiah,
  waLink,
  type Category,
} from "../../utils/helpers";
import Button from "../common/Button";
import SectionTitle from "../common/SectionTitle";

const chips: { value: Category; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "kambing", label: "Kambing" },
  { value: "domba", label: "Domba" },
];

export default function Catalog() {
  const [category, setCategory] = useState<Category>("semua");
  const items = filterCatalog(catalog, category);

  return (
    <section id="katalog" className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionTitle
          title="Katalog Kambing & Domba"
          subtitle="Data contoh (placeholder) — tanyakan stok terbaru via WhatsApp."
        />
        <div className="mb-8 flex flex-wrap gap-3">
          {chips.map((chip) => (
            <button
              key={chip.value}
              type="button"
              onClick={() => setCategory(chip.value)}
              aria-pressed={category === chip.value}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                category === chip.value
                  ? "bg-forest text-white"
                  : "border border-forest bg-white text-forest hover:bg-forest/5"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-line bg-white p-5"
            >
              <div className="flex aspect-video items-center justify-center rounded-lg bg-line/40">
                <span className="text-sm text-moss">Foto (placeholder)</span>
              </div>
              <h3 className="mt-4 font-semibold text-ink">{item.name}</h3>
              <p className="mt-1 text-sm text-moss">
                {item.weightKg} kg • {item.ageMonths} bln
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-lg font-bold text-forest">
                  {formatRupiah(item.price)}
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  href={waLink(
                    `Halo, saya tertarik dengan ${item.name} (${formatRupiah(item.price)}).`,
                  )}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Tanya WA
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
