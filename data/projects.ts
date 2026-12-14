/**
 * PROYECTOS DEL PORTFOLIO
 * -----------------------
 * Para sumar un proyecto:
 *  1. Creá la carpeta public/projects/<slug>/ con dos capturas:
 *       desktop.jpg  (1440 × 900)
 *       mobile.jpg   (780 × 1688, celular de 390 px con densidad 2)
 *  2. Agregá un objeto más a la lista de abajo.
 *
 * Reglas: solo datos verificables. Las funciones que todavía no están publicadas
 * se marcan con `inDevelopment: true` y se muestran como "en desarrollo".
 */
export type ProjectFeature = { label: string; inDevelopment?: boolean };

export type Project = {
  slug: string;
  number: string;
  name: string;
  industry: string;
  location: string;
  description: string;
  features: ProjectFeature[];
  tags: string[];
  url: string;
  screenshots: { desktop: string; mobile: string };
  /** Aclaración honesta sobre qué está publicado y qué no. */
  statusNote?: string;
};

const pendingSystemsNote =
  "La versión online muestra la página de presentación. Las funciones marcadas como “en desarrollo” todavía no están publicadas.";

export const projects: Project[] = [
  {
    slug: "codi-barber",
    number: "01",
    name: "Codi Barber",
    industry: "Barbería y estética masculina",
    location: "Flores, Buenos Aires",
    description:
      "Experiencia digital diseñada para una barbería moderna, combinando identidad visual urbana, presentación del equipo y herramientas orientadas a gestionar reservas y fidelizar clientes.",
    features: [
      { label: "Diseño web personalizado" },
      { label: "Presentación de servicios" },
      { label: "Agenda de turnos", inDevelopment: true },
      { label: "Club de beneficios", inDevelopment: true },
      { label: "Tarjeta digital de fidelización", inDevelopment: true },
      { label: "Presentación de profesionales" },
      { label: "Galería de trabajos" },
      { label: "Reseñas" },
      { label: "Integración con WhatsApp e Instagram" },
    ],
    tags: ["Diseño a medida", "Adaptada a celulares", "Landing page"],
    url: "https://web-barberia-codibarber.vercel.app/",
    screenshots: {
      desktop: "/projects/codi-barber/desktop.jpg",
      mobile: "/projects/codi-barber/mobile.jpg",
    },
    statusNote: pendingSystemsNote,
  },
  {
    slug: "mf-fisico-deportivo",
    number: "02",
    name: "MF Físico Deportivo Integral",
    industry: "Fitness y entrenamiento deportivo",
    location: "Caseros, Buenos Aires",
    description:
      "Página web desarrollada para presentar la propuesta de un centro de entrenamiento, comunicar sus disciplinas y facilitar el acceso a información y reservas.",
    features: [
      { label: "Presentación de disciplinas deportivas" },
      { label: "Metodología de entrenamiento" },
      { label: "Agenda de turnos", inDevelopment: true },
      { label: "Perfil de usuario", inDevelopment: true },
      { label: "Testimonios" },
      { label: "Presentación del entrenador" },
      { label: "Ubicación y horarios" },
      { label: "Integración con WhatsApp" },
    ],
    tags: ["Diseño a medida", "Adaptada a celulares", "Landing page"],
    url: "https://web-gimnasio-mf.vercel.app/",
    screenshots: {
      desktop: "/projects/mf-fisico-deportivo/desktop.jpg",
      mobile: "/projects/mf-fisico-deportivo/mobile.jpg",
    },
    statusNote: pendingSystemsNote,
  },
  {
    slug: "heladeria-palmeiras",
    number: "03",
    name: "Heladería Palmeiras",
    industry: "Gastronomía",
    location: "Buenos Aires",
    description:
      "Experiencia web gastronómica que combina la identidad del comercio con una presentación atractiva de sus productos, promociones y canales de contacto.",
    features: [
      { label: "Identidad visual personalizada" },
      { label: "Presentación de productos" },
      { label: "Promociones comerciales" },
      { label: "Opiniones de clientes" },
      { label: "Información comercial" },
      { label: "Ubicación y horarios" },
      { label: "Integración con Instagram y Google Maps" },
    ],
    tags: ["Diseño a medida", "Adaptada a celulares", "Landing page"],
    url: "https://web-heladeria-palmeiras.vercel.app/",
    screenshots: {
      desktop: "/projects/heladeria-palmeiras/desktop.jpg",
      mobile: "/projects/heladeria-palmeiras/mobile.jpg",
    },
  },
];
