import { Camera, Check, Clapperboard, LayoutGrid, Star, Users } from "lucide-react";
import { extraServices, plans, plansNote } from "@/data/plans";
import { formatArs } from "@/lib/whatsapp";
import { buttonStyles, Container, cx, SectionHeading, WhatsAppLink } from "@/components/ui";

const extraIcons = { fotos: Camera, reels: Clapperboard, contenido: LayoutGrid, gestion: Users } as const;

export function Plans() {
  return (
    <section id="planes" aria-labelledby="planes-title" className="relative py-20 sm:py-28">
      <div aria-hidden className="absolute left-1/2 top-40 -z-10 h-[500px] w-[80%] -translate-x-1/2 rounded-full bg-electric/10 blur-[140px]" />
      <Container>
        <SectionHeading
          id="planes-title"
          align="center"
          kicker="Planes"
          title={
            <>
              Planes claros para <span className="text-gradient">cada etapa de tu negocio.</span>
            </>
          }
          subtitle="Elegí un punto de partida. Después ajustamos el presupuesto a lo que tu proyecto realmente necesita."
        />

        <ul className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan) => (
            <li key={plan.id} className="reveal">
              <article
                aria-labelledby={`plan-${plan.id}`}
                className={cx(
                  "card relative flex h-full flex-col p-7 sm:p-8",
                  plan.highlighted
                    ? "glow-border border-sky/40 bg-gradient-to-b from-electric/20 via-slate/60 to-navy shadow-[0_30px_80px_-30px_rgb(0_123_255/0.7)] lg:-my-4 lg:py-12"
                    : "",
                )}
              >
                {plan.badge && (
                  <p className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-electric to-cyan px-3.5 py-1 text-xs font-semibold text-ink shadow-[0_8px_24px_-8px_rgb(0_217_255/0.8)]">
                    <Star aria-hidden className="h-3.5 w-3.5 fill-current" />
                    {plan.badge}
                  </p>
                )}
                <h3 id={`plan-${plan.id}`} className="text-sm font-semibold tracking-[0.2em] text-sky">
                  {plan.name}
                </h3>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className="text-sm text-muted">desde</span>
                  <span className="font-display text-4xl font-semibold tracking-tight text-white sm:text-[2.6rem]">
                    {formatArs(plan.priceFrom)}
                  </span>
                  <span className="text-sm font-medium text-muted">ARS</span>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75">{plan.summary}</p>
                <hr className="my-7 border-white/10" />
                <ul className="flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] text-white/85">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sky/15 text-sky">
                        <Check aria-hidden className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <WhatsAppLink
                  message={`Hola, ClikearWeb. Quiero consultar por el plan ${plan.name} (desde ${formatArs(plan.priceFrom)} ARS) para mi negocio.`}
                  className={cx(plan.highlighted ? buttonStyles.primary : buttonStyles.secondary, "mt-9 w-full")}
                >
                  {plan.cta}
                </WhatsAppLink>
              </article>
            </li>
          ))}
        </ul>

        <p className="reveal mx-auto mt-10 max-w-3xl rounded-xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-center text-sm leading-relaxed text-muted">
          {plansNote}
        </p>

        {/* Otros servicios digitales */}
        <div className="mt-24">
          <h3 className="reveal text-center text-2xl font-semibold sm:text-3xl">Otros servicios digitales</h3>
          <p className="reveal mx-auto mt-3 max-w-xl text-center text-muted">
            Contenido y diseño para redes sociales, también por separado.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {extraServices.map((s) => {
              const Icon = extraIcons[s.id as keyof typeof extraIcons] ?? LayoutGrid;
              return (
                <li key={s.id} className="reveal">
                  <article className="card flex h-full flex-col p-6 transition hover:-translate-y-1 hover:border-sky/30">
                    <Icon aria-hidden className="h-6 w-6 text-cyan" strokeWidth={1.75} />
                    <h4 className="mt-4 font-display font-semibold text-white">{s.name}</h4>
                    <p className="mt-2 flex-1 text-sm text-muted">
                      desde <span className="font-semibold text-white">{formatArs(s.priceFrom)}</span> ARS
                    </p>
                    <WhatsAppLink
                      icon={false}
                      message={`Hola, ClikearWeb. Quiero consultar por este servicio: ${s.name} (desde ${formatArs(s.priceFrom)} ARS).`}
                      className={cx(buttonStyles.ghost, "mt-5 self-start")}
                      ariaLabel={`Consultar por ${s.name}`}
                    >
                      Consultar
                    </WhatsAppLink>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
