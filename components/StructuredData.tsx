import { getSiteUrl, instagramUrl, site } from "@/data/site";
import { services } from "@/data/services";
import { faq } from "@/data/content";
import { whatsappNumber, hasWhatsApp } from "@/lib/whatsapp";

/** Datos estructurados (schema.org) para buscadores. Solo datos reales de la configuración. */
export function StructuredData() {
  const url = getSiteUrl();
  const business: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    alternateName: `${site.name} · ${site.tagline}`,
    slogan: site.slogan,
    description: site.seo.description,
    url,
    logo: `${url}/brand/logo-icon.png`,
    image: `${url}/brand/og-image.png`,
    address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
    areaServed: site.areaServed,
    knowsAbout: site.seo.keywords,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios digitales",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.description },
      })),
    },
  };
  if (hasWhatsApp) business.telephone = `+${whatsappNumber}`;
  if (site.email) business.email = site.email;
  if (instagramUrl) business.sameAs = [instagramUrl];

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([business, faqPage]).replace(/</g, "\\u003c") }}
    />
  );
}
