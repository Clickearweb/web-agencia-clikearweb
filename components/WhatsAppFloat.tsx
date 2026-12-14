import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

/** Botón flotante. No se muestra mientras falte el número en data/site.ts. */
export function WhatsAppFloat() {
  const url = whatsappUrl();
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp (se abre en una pestaña nueva)"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition hover:-translate-y-1 hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <MessageCircle aria-hidden className="h-7 w-7" />
    </a>
  );
}
