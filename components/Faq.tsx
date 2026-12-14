import { Plus } from "lucide-react";
import { faq } from "@/data/content";
import { Container, SectionHeading } from "@/components/ui";

export function Faq() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="relative py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          id="preguntas-title"
          kicker="Preguntas frecuentes"
          title={
            <>
              Lo que suelen <span className="text-gradient">preguntarnos.</span>
            </>
          }
          subtitle="Si tu duda no está acá, escribinos y te respondemos personalmente."
        />
        <div className="reveal divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {faq.map((item) => (
            <details key={item.question} className="faq-item group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-[17px] font-medium text-white transition hover:text-sky">
                {item.question}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 transition duration-300 group-open:rotate-45 group-open:border-sky/50 group-open:text-sky">
                  <Plus aria-hidden className="h-4 w-4" />
                </span>
              </summary>
              <p className="pb-6 pr-12 leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
