import { testimonials } from "../../data/testimonials";
import SectionTitle from "../common/SectionTitle";

export default function Testimonials() {
  return (
    <section id="testimoni" className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionTitle
          title="Testimoni Pelanggan"
          subtitle="Kata mereka yang sudah mempercayakan ternaknya. (placeholder)"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-xl border border-line bg-white p-8"
            >
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 items-center justify-center rounded-full bg-cream font-display text-lg font-semibold text-forest"
                >
                  {t.name.charAt(0)}
                </span>
                <figcaption className="text-sm font-semibold text-ink">
                  {t.name}
                  <span className="block font-normal text-moss">{t.city}</span>
                </figcaption>
              </div>
              <blockquote className="mt-5 leading-relaxed text-moss">
                “{t.quote}”
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
