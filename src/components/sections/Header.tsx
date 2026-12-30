import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "../../data/site";
import { waLink } from "../../utils/helpers";
import Button from "../common/Button";

const navLinks = [
  { href: "#layanan", label: "Layanan" },
  { href: "#katalog", label: "Katalog" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-wide text-ink"
        >
          {site.brand.toUpperCase().replaceAll(" ", "")}
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink hover:text-forest"
            >
              {link.label}
            </a>
          ))}
          <Button variant="wa" href={waLink(site.waGreeting)}>
            Chat WhatsApp
          </Button>
        </nav>
        <button
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="p-2 text-ink md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-line bg-white px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <Button variant="wa" href={waLink(site.waGreeting)} className="w-full">
                Chat WhatsApp
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
