import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui";
import { Footer } from "@/components/Footer";

export function LegalLayout({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-ink/80 backdrop-blur-xl">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" aria-label={`${site.name}, volver al inicio`}>
            <Image
              src="/brand/logo-horizontal-dark.svg"
              alt={`${site.name} · ${site.tagline}`}
              width={2007}
              height={467}
              sizes="160px"
              priority
              className="h-9 w-auto"
            />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-sky">
            <ArrowLeft aria-hidden className="h-4 w-4" /> Volver al inicio
          </Link>
        </Container>
      </header>
      <main id="contenido" className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-muted">Última actualización: {updated}</p>
          <div className="mt-10 space-y-8 leading-relaxed text-white/80 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:mt-3 [&_ul]:space-y-2">
            {children}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
