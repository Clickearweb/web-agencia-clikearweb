import {
  BadgeDollarSign,
  Handshake,
  Layers,
  MessagesSquare,
  type LucideIcon,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { plans } from "@/data/plans";
import { formatArs } from "@/lib/whatsapp";

export const heroDifferentiators = [
  "Diseño personalizado",
  "Atención directa",
  "Soluciones adaptadas a tu negocio",
];

export const whyUs: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Diseños personalizados",
    text: "Cada proyecto parte de la identidad de tu negocio. Nada de plantillas repetidas.",
    icon: Sparkles,
  },
  {
    title: "Atención directa y cercana",
    text: "Hablás siempre con quien diseña y desarrolla tu proyecto, sin intermediarios.",
    icon: MessagesSquare,
  },
  {
    title: "Precios claros",
    text: "Valores iniciales publicados y un presupuesto detallado antes de empezar.",
    icon: BadgeDollarSign,
  },
  {
    title: "Soluciones escalables",
    text: "Tu web puede crecer con nuevas secciones y funciones a medida que lo necesites.",
    icon: Layers,
  },
  {
    title: "Optimización para celulares",
    text: "Diseñamos pensando primero en el celular, donde está la mayoría de tus clientes.",
    icon: Smartphone,
  },
  {
    title: "Acompañamiento durante el desarrollo",
    text: "Te mostramos avances y ajustamos lo acordado en cada etapa del proyecto.",
    icon: Handshake,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Conocemos tu negocio",
    text: "Analizamos tus necesidades, tus objetivos y las características de tu público.",
  },
  {
    number: "02",
    title: "Diseñamos tu propuesta",
    text: "Definimos la identidad visual, las funcionalidades y la estructura del proyecto.",
  },
  {
    number: "03",
    title: "Desarrollamos y ajustamos",
    text: "Construimos la solución digital y realizamos las modificaciones acordadas.",
  },
  {
    number: "04",
    title: "Publicamos tu proyecto",
    text: "Preparamos la web para su lanzamiento y te acompañamos en la puesta en funcionamiento.",
  },
];

export const aboutText =
  "ClikearWeb nace con el objetivo de acercar soluciones digitales profesionales a comercios, emprendedores y pequeñas empresas. Creemos que tener una presencia digital de calidad no debería ser complicado ni inaccesible. Por eso combinamos diseño, tecnología, creatividad y estrategia comercial para desarrollar soluciones adaptadas a las necesidades reales de cada negocio. Trabajamos de manera directa y personalizada, acompañando cada proyecto desde la primera idea hasta su publicación.";

const priceList = plans.map((p) => `${p.name} desde ${formatArs(p.priceFrom)} ARS`).join(", ");

export const faq: { question: string; answer: string }[] = [
  {
    question: "¿Cuánto cuesta crear una página web?",
    answer: `Depende de lo que necesite tu negocio. Como referencia, nuestros planes arrancan así: ${priceList}. Después de conocer tu proyecto te enviamos un presupuesto detallado.`,
  },
  {
    question: "¿Cuánto tiempo demora el desarrollo?",
    answer:
      "Depende del alcance y de que tengamos el material listo (textos, fotos, logo). Una página de presentación lleva menos tiempo que un sistema a medida. Al presupuestar te damos un plazo estimado; en proyectos complejos lo definimos una vez acordado el alcance.",
  },
  {
    question: "¿Necesito conocimientos técnicos?",
    answer:
      "No. Nos ocupamos de toda la parte técnica y te explicamos cada paso en un lenguaje simple.",
  },
  {
    question: "¿Mi página se verá correctamente desde el celular?",
    answer:
      "Sí. Todas las páginas se diseñan para verse bien en celulares, tablets y computadoras, y las revisamos en distintos tamaños de pantalla antes de entregarlas.",
  },
  {
    question: "¿Puedo incorporar un sistema de reservas?",
    answer:
      "Sí. Las agendas y reservas se incluyen en el plan Pro, según el alcance, o en el plan Premium. Como cada negocio funciona distinto, primero vemos juntos qué necesitás.",
  },
  {
    question: "¿El dominio y el alojamiento están incluidos?",
    answer:
      "No están incluidos en los precios iniciales. Se presupuestan aparte según cada proyecto, y te asesoramos para elegir y contratar lo que convenga.",
  },
  {
    question: "¿Cómo se realizan los pagos?",
    answer:
      "Habitualmente se abona un 50 % de anticipo para comenzar y el saldo al momento de la entrega, según las condiciones acordadas en cada presupuesto.",
  },
  {
    question: "¿Ofrecen mantenimiento después de publicar la web?",
    answer:
      "Sí. Podés contratar mantenimiento para actualizaciones, cambios y soporte. Se presupuesta aparte según lo que necesites.",
  },
  {
    question: "¿Trabajan con clientes de otros países?",
    answer:
      "Sí. Trabajamos de forma online con clientes de Argentina y de otros países de habla hispana.",
  },
];

export const formServiceOptions = [
  "Página web",
  "Sistema de reservas y turnos",
  "Marketing digital y redes sociales",
  "Edición de videos y reels",
  "Diseño gráfico y edición fotográfica",
  "Automatización y soluciones digitales",
  ...plans.map((p) => `Plan ${p.name}`),
  "Otro / todavía no lo sé",
];

export const formBudgetOptions = [
  "Hasta $150.000",
  "Entre $150.000 y $250.000",
  "Entre $250.000 y $350.000",
  "Más de $350.000",
  "Todavía no lo sé",
];
