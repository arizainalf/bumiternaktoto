import { MessageCircle } from "lucide-react";
import { site } from "../../data/site";
import { waLink } from "../../utils/helpers";

export default function FloatingWa() {
  return (
    <a
      href={waLink(site.waGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-pine text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  );
}
