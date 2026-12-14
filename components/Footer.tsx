import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { instagramUrl, nav, site } from "@/data/site";
import { services } from "@/data/services";
import { hasWhatsApp, whatsappUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  const wa = whatsappUrl();

  return (
    <footer className="relative border-t border-white/[0.07] bg-navy/60 pt-16">
      <Container className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image
            src="/brand/logo-horizontal-dark.svg"
            alt={`${site.name} · ${site.tagline}`}
            width={2007}
            height={467}
            sizes="180px"
            className="h-10 w-auto"
          />
          <p className="mt-5 font-display text-lg italic text-white">{site.slogan}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{site.shortDescription}</p>
        </div>

        <nav aria-label="Navegación del pie">
          <h2 className="text-sm font-semibold text-white">Secciones</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={`/${n.href}`} className="text-muted transition hover:text-sky">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Servicios</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href="/#servicios" className="text-muted transition hover:text-sky">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {hasWhatsApp && wa ? (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted transition hover:text-sky">
                  <MessageCircle aria-hidden className="h-4 w-4" /> WhatsApp
                </a>
              </li>
            ) : (
              <li>
                <Link href="/#contacto" className="flex items-center gap-2 text-muted transition hover:text-sky">
                  <MessageCircle aria-hidden className="h-4 w-4" /> Formulario de contacto
                </Link>
              </li>
            )}
            {instagramUrl && (
              <li>
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted transition hover:text-sky">
                  <InstagramIcon /> @{site.instagram.replace(/^@/, "")}
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all text-muted transition hover:text-sky">
                  <Mail aria-hidden className="h-4 w-4 shrink-0" /> {site.email}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2 text-muted">
              <MapPin aria-hidden className="h-4 w-4" /> {site.location}
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/[0.07]">
        <Container className="flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name} · {site.tagline}. Todos los derechos reservados.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacidad" className="transition hover:text-sky">
                Política de privacidad
              </Link>
            </li>
            <li>
              <Link href="/terminos" className="transition hover:text-sky">
                Términos y condiciones
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </svg>
  );
}
