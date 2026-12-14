"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { buttonStyles, cx, WhatsAppLink } from "@/components/ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Cierra el menú y recién después hace scroll (con el menú abierto la página está bloqueada).
  function navigate(e: MouseEvent<HTMLAnchorElement>) {
    const href = e.currentTarget.getAttribute("href") ?? "";
    setOpen(false);
    if (!href.startsWith("#")) return;
    e.preventDefault();
    requestAnimationFrame(() => {
      document.body.style.overflow = "";
      document.querySelector(href)?.scrollIntoView();
      history.replaceState(null, "", href);
    });
  }

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-white/[0.07] bg-ink/75 backdrop-blur-xl"
          : "border-transparent bg-ink/30 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8">
        <a href="#inicio" className="shrink-0" aria-label={`${site.name}, ir al inicio`} onClick={() => setOpen(false)}>
          <Image
            src="/brand/logo-horizontal-dark.svg"
            alt={`${site.name} · ${site.tagline}`}
            width={2007}
            height={467}
            priority
            sizes="160px"
            className="h-8 w-auto sm:h-9"
          />
        </a>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-1.5">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-[13.5px] text-muted transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppLink className={cx(buttonStyles.primary, "!px-5 !py-2.5 max-sm:!hidden")}>
            Solicitar presupuesto
          </WhatsAppLink>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-sky/50 xl:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/[0.07] bg-ink/95 backdrop-blur-xl sm:h-[calc(100dvh-72px)] xl:hidden"
      >
        <nav aria-label="Menú móvil" className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={navigate}
                  className="flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-lg text-white/90 transition hover:text-sky"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <WhatsAppLink className={cx(buttonStyles.primary, "mt-8 w-full")} onClick={navigate}>Solicitar presupuesto</WhatsAppLink>
        </nav>
      </div>
    </header>
  );
}
