import { steps } from "../../data/steps";
import SectionTitle from "../common/SectionTitle";

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionTitle
          title="Cara Kerja Titip Pelihara"
          subtitle="Tiga langkah sederhana untuk menitipkan ternak Anda. (placeholder)"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <article
              key={step.title}
              className="relative rounded-xl border border-line bg-white p-8 text-center"
            >
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-4 top-1/2 hidden size-8 -translate-y-1/2 items-center justify-center text-2xl text-moss md:flex"
                >
                  →
                </span>
              )}
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-forest text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-moss">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
