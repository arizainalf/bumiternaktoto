import { ImagePlus } from "lucide-react";
import { site } from "../../data/site";
import { waLink } from "../../utils/helpers";
import Button from "../common/Button";

export default function Hero() {
  return (
    <section id="top" className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-block rounded-full border border-forest bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-forest">
            PETERNAKAN KAMBING &amp; DOMBA
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Titip pelihara &amp; beli kambing/domba dengan aman
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-moss">
            Ternak Anda kami pelihara dengan pakan berkualitas dan laporan
            berkala. Ingin membeli? Pilih dari katalog kami — atau jual ternak
            Anda dengan harga wajar. (placeholder)
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="primary" href="#katalog">
              Lihat Katalog
            </Button>
            <Button variant="secondary" href={waLink(site.waGreeting)}>
              Chat WhatsApp
            </Button>
          </div>
        </div>
        <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-line bg-line/40">
          <div className="text-center">
            <ImagePlus className="mx-auto size-10 text-moss" aria-hidden="true" />
            <p className="mt-2 text-sm text-moss">Foto ternak (placeholder)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
