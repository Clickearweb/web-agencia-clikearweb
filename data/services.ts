import {
  Bot,
  CalendarCheck,
  Clapperboard,
  type LucideIcon,
  Megaphone,
  MonitorSmartphone,
  Palette,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "web",
    title: "Diseño y desarrollo web",
    description:
      "Páginas web modernas, rápidas y adaptadas a celulares, diseñadas según la identidad y las necesidades de cada negocio.",
    icon: MonitorSmartphone,
  },
  {
    id: "reservas",
    title: "Sistemas de reservas y turnos",
    description:
      "Soluciones personalizadas para comercios y profesionales que necesitan organizar sus citas y facilitar las reservas de sus clientes.",
    icon: CalendarCheck,
  },
  {
    id: "marketing",
    title: "Marketing digital y redes sociales",
    description:
      "Diseño de estrategias y contenido comercial para mejorar la presencia digital de marcas y emprendimientos.",
    icon: Megaphone,
  },
  {
    id: "video",
    title: "Edición de videos y reels",
    description:
      "Producción de contenido audiovisual para Instagram, TikTok, YouTube Shorts y campañas comerciales.",
    icon: Clapperboard,
  },
  {
    id: "diseno",
    title: "Diseño gráfico y edición fotográfica",
    description:
      "Creación de piezas digitales, publicaciones, catálogos y optimización de imágenes comerciales.",
    icon: Palette,
  },
  {
    id: "automatizacion",
    title: "Automatización y soluciones digitales",
    description:
      "Integración de herramientas, formularios, sistemas de fidelización, WhatsApp y otras funcionalidades adaptadas a cada negocio.",
    icon: Bot,
  },
];
