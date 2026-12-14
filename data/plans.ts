/**
 * PLANES Y PRECIOS (en pesos argentinos, valores "desde").
 * Para cambiar un precio, editá solo el número de `priceFrom`.
 */
export type Plan = {
  id: string;
  name: string;
  priceFrom: number;
  summary: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
};

export const plans: Plan[] = [
  {
    id: "essential",
    name: "CLIKEAR ESSENTIAL",
    priceFrom: 150000,
    summary: "Ideal para comercios y profesionales que necesitan presencia online.",
    features: [
      "Diseño web personalizado",
      "Landing page comercial",
      "Adaptación a celulares",
      "Presentación de servicios y productos",
      "Integración con WhatsApp",
      "Redes sociales",
      "Ubicación mediante Google Maps",
      "SEO técnico básico",
      "Hasta dos rondas de modificaciones",
    ],
    cta: "Consultar por Essential",
  },
  {
    id: "pro",
    name: "CLIKEAR PRO",
    priceFrom: 250000,
    summary: "Ideal para negocios que necesitan herramientas comerciales adicionales.",
    features: [
      "Todo lo de Essential",
      "Mayor personalización",
      "Secciones adicionales",
      "Formularios personalizados",
      "Integración de agendas o reservas, según alcance",
      "Presentación de profesionales",
      "Funcionalidades comerciales específicas",
    ],
    cta: "Consultar por Pro",
    highlighted: true,
    badge: "Recomendado para negocios con turnos",
  },
  {
    id: "premium",
    name: "CLIKEAR PREMIUM",
    priceFrom: 350000,
    summary: "Ideal para negocios que necesitan digitalizar procesos.",
    features: [
      "Todo lo de Pro",
      "Sistemas personalizados",
      "Integraciones avanzadas",
      "Fidelización de clientes",
      "Club de beneficios",
      "Automatizaciones",
      "Funcionalidades a medida, según presupuesto",
    ],
    cta: "Consultar por Premium",
  },
];

export const plansNote =
  "Los valores son orientativos y corresponden a precios iniciales de desarrollo. El dominio, alojamiento, mantenimiento, servicios de terceros y funcionalidades adicionales se presupuestan según cada proyecto.";

export type ExtraService = { id: string; name: string; priceFrom: number };

export const extraServices: ExtraService[] = [
  { id: "fotos", name: "Pack de edición de fotografías", priceFrom: 25000 },
  { id: "reels", name: "Pack de tres reels", priceFrom: 40000 },
  { id: "contenido", name: "Pack de contenido para redes sociales", priceFrom: 50000 },
  { id: "gestion", name: "Gestión mensual de redes sociales", priceFrom: 180000 },
];
