import { faqs } from "../../data/faqs";
import { ChevronDown } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionTitle title="FAQ" subtitle="Pertanyaan yang sering diajukan." />
        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-lg border border-line bg-cream open:border-forest/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown
                  className="size-5 shrink-0 text-moss transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-4 leading-relaxed text-moss">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
