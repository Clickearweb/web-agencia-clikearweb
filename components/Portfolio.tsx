import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/Mockups";
import { ScreenshotViewer } from "@/components/ScreenshotViewer";
import { buttonStyles, Container, cx, SectionHeading, WhatsAppLink } from "@/components/ui";

export function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="relative py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-navy/0 via-navy/70 to-navy/0" />
      <Container>
        <SectionHeading
          id="portfolio-title"
          kicker="Portfolio"
          title={
            <>
              Ideas que se convierten en <span className="text-gradient">experiencias digitales.</span>
            </>
          }
          subtitle="Explorá nuestros proyectos y descubrí cómo adaptamos la tecnología a las necesidades de diferentes negocios."
        />

        <div className="mt-16 flex flex-col gap-10 lg:gap-14">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} reversed={i % 2 === 1} />
          ))}
        </div>

        {/* CTA después del portfolio */}
        <div className="reveal card glow-border relative mt-20 overflow-hidden px-6 py-12 text-center sm:px-12">
          <div aria-hidden className="absolute -top-24 left-1/2 -z-0 h-48 w-[70%] -translate-x-1/2 rounded-full bg-electric/25 blur-3xl" />
          <div className="relative">
            <h3 className="text-2xl font-semibold sm:text-3xl">¿Querés que tu negocio sea el próximo proyecto?</h3>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Contanos qué hacés y qué necesitás. Te respondemos con una propuesta pensada para tu negocio.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppLink
                className={buttonStyles.primary}
                message="Hola, ClikearWeb. Vi su portfolio y me gustaría un proyecto similar para mi negocio."
              >
                Quiero mi proyecto
              </WhatsAppLink>
              <a href="#planes" className={buttonStyles.secondary}>
                Ver planes y precios
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ProjectCard({ project: p, reversed }: { project: Project; reversed: boolean }) {
  return (
    <article
      aria-labelledby={`proyecto-${p.slug}`}
      className="reveal card glow-border group/mock grid overflow-hidden transition duration-500 hover:border-sky/25 hover:shadow-[0_40px_100px_-50px_rgb(0_123_255/0.7)] lg:grid-cols-2"
    >
      {/* Visual */}
      <div
        className={cx(
          "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate/60 via-navy to-ink px-6 pb-10 pt-10 sm:px-12 lg:py-14",
          reversed && "lg:order-2",
        )}
      >
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-[60%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/20 blur-3xl transition duration-700 group-hover/mock:bg-cyan/25"
        />
        <div className="relative w-full max-w-[540px] pr-[10%] transition duration-700 ease-out group-hover/mock:-translate-y-1.5">
          <LaptopMockup src={p.screenshots.desktop} alt={`Página de inicio de ${p.name} en computadora`} />
          <PhoneMockup
            src={p.screenshots.mobile}
            alt={`Página de inicio de ${p.name} en celular`}
            className="absolute -bottom-4 right-0 w-[25%] transition duration-700 ease-out group-hover/mock:-translate-y-3"
          />
        </div>
        <span
          aria-hidden
          className="absolute left-5 top-4 font-display text-6xl font-semibold text-white/[0.06] sm:text-7xl"
        >
          {p.number}
        </span>
      </div>

      {/* Información */}
      <div className="flex flex-col p-7 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky">
          {p.number} · {p.industry}
        </p>
        <h3 id={`proyecto-${p.slug}`} className="mt-3 text-2xl font-semibold sm:text-3xl">
          {p.name}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
          <MapPin aria-hidden className="h-4 w-4" /> {p.location}
        </p>
        <p className="mt-5 leading-relaxed text-white/80">{p.description}</p>

        <h4 className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">Funcionalidades destacadas</h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {p.features.map((f) => (
            <li
              key={f.label}
              className={cx(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px]",
                f.inDevelopment ? "border-white/10 text-muted" : "border-sky/20 bg-sky/[0.06] text-white/85",
              )}
            >
              {f.label}
              {f.inDevelopment && (
                <span className="inline-flex items-center gap-1 text-[11px] text-sky/80">
                  <Clock3 aria-hidden className="h-3 w-3" /> en desarrollo
                </span>
              )}
            </li>
          ))}
        </ul>

        {p.statusNote && <p className="mt-4 text-xs leading-relaxed text-muted/90">{p.statusNote}</p>}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Etiquetas">
          {p.tags.map((t) => (
            <li key={t} className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-muted">
              #{t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 pt-1 sm:flex-row lg:mt-auto lg:pt-8">
          <ScreenshotViewer project={p} />
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles.secondary}
            aria-label={`Visitar el sitio de ${p.name} (se abre en una pestaña nueva)`}
          >
            Visitar sitio
            <ArrowUpRight aria-hidden className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
