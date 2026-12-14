import { site } from "@/data/site";

/** Solo dígitos. Vacío si todavía no se cargó el número. */
export const whatsappNumber = site.whatsappNumber.replace(/\D/g, "");

export const hasWhatsApp = whatsappNumber.length >= 8;

/**
 * Devuelve el enlace de WhatsApp con el mensaje codificado,
 * o null si el número todavía no está configurado.
 */
export function whatsappUrl(message: string = site.whatsappDefaultMessage): string | null {
  if (!hasWhatsApp) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatArs(value: number): string {
  return `$${new Intl.NumberFormat("es-AR").format(value)}`;
}
