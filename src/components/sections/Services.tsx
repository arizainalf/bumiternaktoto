import { services } from "../../data/services";
import { waLink } from "../../utils/helpers";
import { MessageCircle } from "lucide-react";
import Button from "../common/Button";
import SectionTitle from "../common/SectionTitle";

export default function Services() {
  return (
    <section id="layanan" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionTitle
          title="Layanan Kami"
          subtitle="Tiga cara kami melayani Anda dan ternak Anda. (placeholder)"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col items-center rounded-xl border border-line bg-white p-8 text-center"
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-cream text-forest">
                <service.icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-3 leading-relaxed text-moss">
                {service.description}
              </p>
              <Button
                variant="secondary"
                href={waLink(service.message)}
                className="mt-6 w-full"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Tanya via WhatsApp
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
