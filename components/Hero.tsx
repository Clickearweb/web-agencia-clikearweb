import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { heroDifferentiators } from "@/data/content";
import { projects } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/Mockups";
import { buttonStyles, Container, Kicker, WhatsAppLink } from "@/components/ui";

export function Hero() {
  const [laptop, phone, side] = projects;

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 sm:pt-36 lg:pt-40">
      {/* Fondo: grilla + luces */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000,transparent)]" />
      <div aria-hidden className="absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-electric/25 blur-[120px]" />
      <div aria-hidden className="absolute -right-32 top-40 -z-10 h-[420px] w-[420px] rounded-full bg-cyan/15 blur-[120px]" />

      <Container className="grid items-center gap-14 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-28">
        <div>
          <Kicker>Estudio digital · Diseño web &amp; marketing</Kicker>
          <h1
            id="hero-title"
            className="mt-6 text-[2.35rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            Transformamos tu negocio en una <span className="text-gradient">experiencia digital.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Creamos páginas web profesionales, contenido digital y soluciones tecnológicas diseñadas para mejorar tu
            presencia online, conectar con nuevos clientes y hacer crecer tu negocio.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink className={buttonStyles.primary}>Solicitar presupuesto</WhatsAppLink>
            <a href="#portfolio" className={buttonStyles.secondary}>
              Explorar nuestros proyectos
              <ArrowRight aria-hidden className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.07] pt-6">
            {heroDifferentiators.map((d) => (
              <li key={d} className="flex items-center gap-2 text-sm text-white/85">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-sky/15 text-sky">
                  <Check aria-hidden className="h-3 w-3" strokeWidth={3} />
                </span>
                {d}
              </li>
            ))}
          </ul>
        </div>

        {/* Composición de dispositivos con capturas reales */}
        <div className="relative mx-auto w-full max-w-[620px] pb-6 pr-[12%] pt-[8%] lg:max-w-none">
          <div aria-hidden className="absolute inset-[10%] -z-10 rounded-full bg-gradient-to-tr from-electric/30 via-sky/10 to-cyan/25 blur-3xl" />

          <div className="absolute right-0 top-0 w-[44%] rotate-[4deg] opacity-80">
            <div className="card overflow-hidden !rounded-xl p-1.5">
              <div className="mb-1.5 flex gap-1 px-1">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/20" />
                ))}
              </div>
              <LaptopScreen src={side.screenshots.desktop} alt={`Captura del sitio de ${side.name}`} />
            </div>
          </div>

          <div className="animate-float relative">
            <LaptopMockup
              src={laptop.screenshots.desktop}
              alt={`Sitio web de ${laptop.name} visto en computadora`}
              priority
              sizes="(min-width: 1024px) 520px, 80vw"
            />
          </div>

          <PhoneMockup
            src={phone.screenshots.mobile}
            alt={`Sitio web de ${phone.name} visto en celular`}
            priority
            sizes="(min-width: 1024px) 170px, 26vw"
            className="absolute -bottom-2 right-0 w-[27%]"
          />

          <p className="mt-8 text-center text-xs text-muted/80 sm:text-left">
            Capturas reales de proyectos de nuestro portfolio.
          </p>
        </div>
      </Container>
    </section>
  );
}

function LaptopScreen({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-navy">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 260px, 40vw" className="object-cover object-top" />
    </div>
  );
}
