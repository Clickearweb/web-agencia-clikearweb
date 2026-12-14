/**
 * CONFIGURACIÓN CENTRAL DE CLIKEARWEB
 * -----------------------------------
 * Todo lo que cambia seguido (contacto, redes, dirección del sitio) está acá.
 *
 * PENDIENTES (no inventar datos):
 *  - whatsappNumber: número de WhatsApp de ClikearWeb, solo dígitos, con código de país.
 *      Ejemplo de formato (NO es un número real): "549XXXXXXXXXX".
 *      Mientras esté vacío, los botones de WhatsApp llevan al formulario de contacto
 *      y el botón flotante no se muestra.
 *  - instagram: usuario de Instagram sin "@". Vacío = no se muestra.
 *  - email: correo de contacto. Vacío = no se muestra.
 *  - siteUrl: dirección final del sitio (ej. el dominio propio). Vacío = se usa la de Netlify/Vercel o localhost.
 */
type SiteConfig = {
  name: string;
  tagline: string;
  slogan: string;
  shortDescription: string;
  location: string;
  areaServed: string[];
  siteUrl: string;
  whatsappNumber: string;
  instagram: string;
  email: string;
  whatsappDefaultMessage: string;
  seo: { title: string; description: string; keywords: string[] };
};

export const site: SiteConfig = {
  name: "ClikearWeb",
  tagline: "Estudio Digital",
  slogan: "Tu negocio, a un clic de crecer.",
  shortDescription:
    "Estudio digital de Buenos Aires. Diseñamos páginas web, contenido y soluciones digitales para comercios, emprendedores y pymes.",
  location: "Buenos Aires, Argentina",
  areaServed: ["Argentina", "Países de habla hispana"],

  siteUrl: "",
  // Provisorio: número personal (11 5663-8823). Cambiarlo acá cuando haya uno de ClikearWeb.
  whatsappNumber: "5491156638823",
  instagram: "",
  email: "clickearweb@gmail.com",

  whatsappDefaultMessage:
    "Hola, ClikearWeb. Estoy interesado en sus servicios digitales y me gustaría solicitar un presupuesto para mi negocio.",

  seo: {
    title: "ClikearWeb | Diseño Web y Marketing Digital en Argentina",
    description:
      "Creamos páginas web profesionales, sistemas de reservas, contenido digital y soluciones para comercios, emprendedores y empresas. Solicitá tu presupuesto con ClikearWeb.",
    keywords: [
      "diseño web Argentina",
      "diseño de páginas web para comercios",
      "diseño web Buenos Aires",
      "páginas web para emprendedores",
      "marketing digital para comercios",
      "sistemas de reservas online",
      "desarrollo web profesional",
    ],
  },
};

export const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Planes", href: "#planes" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Preguntas frecuentes", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
] as const;

/** URL base del sitio, usada para SEO (sitemap, Open Graph, datos estructurados). */
export function getSiteUrl(): string {
  const fromConfig = site.siteUrl || process.env.NEXT_PUBLIC_SITE_URL;
  if (fromConfig) return fromConfig.replace(/\/$/, "");
  // Netlify define URL con la dirección principal del sitio al publicar.
  if (process.env.NETLIFY && process.env.URL) return process.env.URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const instagramUrl = site.instagram
  ? `https://www.instagram.com/${site.instagram.replace(/^@/, "")}/`
  : null;
