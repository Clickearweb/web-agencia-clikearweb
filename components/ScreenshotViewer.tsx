"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Eye, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { buttonStyles } from "@/components/ui";

/** Botón "Explorar proyecto": abre las capturas en grande (computadora y celular). */
export function ScreenshotViewer({ project: p }: { project: Project }) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" className={buttonStyles.primary} onClick={() => ref.current?.showModal()}>
        <Eye aria-hidden className="h-4 w-4" />
        Explorar proyecto
      </button>

      <dialog
        ref={ref}
        aria-labelledby={`visor-${p.slug}`}
        className="m-auto max-h-[92dvh] w-[min(1100px,94vw)] overflow-y-auto rounded-2xl border border-white/10 bg-navy p-0 text-white shadow-2xl backdrop:bg-transparent"
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-navy/95 px-5 py-4 backdrop-blur">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.14em] text-sky">{p.industry}</p>
            <h3 id={`visor-${p.slug}`} className="truncate text-lg font-semibold">
              {p.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 transition hover:border-sky/50"
            aria-label="Cerrar"
          >
            <X aria-hidden className="h-5 w-5" />
          </button>
        </div>
        <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[1fr_auto] md:items-start">
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10">
              <Image
                src={p.screenshots.desktop}
                alt={`Captura de ${p.name} en computadora`}
                fill
                sizes="(min-width: 768px) 760px, 90vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-2 text-xs text-muted">Vista en computadora</figcaption>
          </figure>
          <figure className="mx-auto w-[220px]">
            <div className="relative aspect-[390/844] overflow-hidden rounded-[1.6rem] border-4 border-[#1b2538]">
              <Image
                src={p.screenshots.mobile}
                alt={`Captura de ${p.name} en celular`}
                fill
                sizes="220px"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-muted">Vista en celular</figcaption>
          </figure>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">{p.statusNote ?? "Capturas reales del sitio publicado."}</p>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
            Visitar sitio
            <ArrowUpRight aria-hidden className="h-4 w-4" />
          </a>
        </div>
      </dialog>
    </>
  );
}
