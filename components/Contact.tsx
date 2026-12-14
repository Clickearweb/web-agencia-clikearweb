import { MessageCircle } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { Container, Kicker } from "@/components/ui";
import { hasWhatsApp, whatsappUrl } from "@/lib/whatsapp";

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-[500px] w-[90%] -translate-x-1/2 rounded-full bg-electric/15 blur-[140px]" />
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="reveal">
          <Kicker>Contacto</Kicker>
          <h2 id="contacto-title" className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Contanos tu idea. <span className="text-gradient">Nosotros la llevamos a internet.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Completá el formulario y se abre WhatsApp con tu consulta ordenada. Te respondemos de forma directa y
            personalizada.
          </p>
          {hasWhatsApp && (
            <a
              href={whatsappUrl() ?? "#contacto"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky transition hover:text-cyan"
            >
              <MessageCircle aria-hidden className="h-4 w-4" />
              ¿Preferís escribir directo? Abrí WhatsApp
            </a>
          )}
        </div>
        <div className="reveal">
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}
