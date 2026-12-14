import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Container, SectionHeading, WhatsAppLink, buttonStyles } from "@/components/ui";

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="servicios-title"
          kicker="Servicios"
          title={
            <>
              Todo lo que tu negocio necesita para <span className="text-gradient">crecer en internet.</span>
            </>
          }
          subtitle="Diseño web profesional, marketing digital para comercios y soluciones a medida, en un solo lugar."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, description, icon: Icon }) => (
            <li key={id} className="reveal">
              <article className="card glow-border group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1 hover:border-sky/30 hover:shadow-[0_24px_60px_-30px_rgb(0_123_255/0.6)]">
                <div className="grid h-12 w-12 place-items-center rounded-xl border border-sky/20 bg-gradient-to-br from-electric/20 to-cyan/10 text-cyan transition group-hover:shadow-[0_0_24px_-4px_rgb(0_217_255/0.6)]">
                  <Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{description}</p>
                <WhatsAppLink
                  icon={false}
                  message={`Hola, ClikearWeb. Quiero consultar por el servicio de ${title.toLowerCase()} para mi negocio.`}
                  className={`${buttonStyles.ghost} mt-6 self-start`}
                  ariaLabel={`Consultar por ${title}`}
                >
                  Consultar
                  <ArrowUpRight aria-hidden className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </WhatsAppLink>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
