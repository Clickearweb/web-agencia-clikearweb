import Image from "next/image";
import { aboutText, processSteps, whyUs } from "@/data/content";
import { site } from "@/data/site";
import { Container, Kicker, SectionHeading } from "@/components/ui";

export function WhyUs() {
  return (
    <section aria-labelledby="por-que-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="por-que-title"
          kicker="Por qué ClikearWeb"
          title={
            <>
              Tecnología que se adapta <span className="text-gradient">a tu negocio.</span>
            </>
          }
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map(({ title, text, icon: Icon }) => (
            <li key={title} className="group bg-ink p-7 transition hover:bg-navy sm:p-8">
              <Icon aria-hidden className="h-6 w-6 text-sky transition group-hover:text-cyan" strokeWidth={1.75} />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Process() {
  return (
    <section aria-labelledby="proceso-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="proceso-title"
          kicker="Cómo trabajamos"
          title={
            <>
              Un proceso simple, <span className="text-gradient">de la idea a la publicación.</span>
            </>
          }
        />
        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-sky/40 to-transparent lg:block"
          />
        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s) => (
            <li key={s.number} className="reveal relative">
              <div className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl border border-sky/30 bg-navy font-display text-lg font-semibold text-cyan shadow-[0_0_30px_-8px_rgb(0_217_255/0.6)]">
                {s.number}
              </div>
              <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        </div>
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="relative py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="reveal relative mx-auto w-full max-w-[380px]">
          <div aria-hidden className="absolute inset-[8%] rounded-full bg-electric/30 blur-3xl" />
          <Image
            src="/brand/logo-round.webp"
            alt={`${site.name} · ${site.tagline} · ${site.slogan}`}
            width={1254}
            height={1254}
            sizes="(min-width: 1024px) 380px, 80vw"
            className="relative h-auto w-full rounded-full"
          />
        </div>
        <div className="reveal">
          <Kicker>Nosotros</Kicker>
          <h2 id="nosotros-title" className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Detrás de cada proyecto, <span className="text-gradient">una idea que merece crecer.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">{aboutText}</p>
          <p className="mt-6 text-sm text-muted">Desde {site.location}, para comercios y emprendedores de habla hispana.</p>
        </div>
      </Container>
    </section>
  );
}
