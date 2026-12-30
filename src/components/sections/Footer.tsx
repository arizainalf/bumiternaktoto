import { MessageCircle } from "lucide-react";
import { site } from "../../data/site";
import { waLink } from "../../utils/helpers";
import Button from "../common/Button";

export default function Footer() {
  return (
    <footer id="kontak" className="scroll-mt-20 bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold tracking-wide">
              {site.brand.toUpperCase().replaceAll(" ", "")}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-moss">
              {site.tagline}. (placeholder)
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              Kontak
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-moss">
              <li>WhatsApp: {site.waDisplay}</li>
              <li>Email: halo@bumiternaktoto.id (placeholder)</li>
            </ul>
            <Button
              variant="wa"
              href={waLink(site.waGreeting)}
              className="mt-6"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Chat WhatsApp
            </Button>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              Lokasi &amp; Jam
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-moss">
              <li>{site.location}</li>
              <li>{site.hours}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-forest/40 pt-6 text-xs text-moss">
          © {new Date().getFullYear()} {site.brand} — konten placeholder,
          siap diganti dengan data asli.
        </div>
      </div>
    </footer>
  );
}
