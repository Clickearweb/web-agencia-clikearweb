import type { MouseEvent, ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-sky/20 bg-sky/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky sm:text-xs">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_2px_rgb(0_217_255/0.6)]" />
      {children}
    </p>
  );
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "left",
  id,
}: {
  kicker: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={cx("reveal max-w-3xl", align === "center" && "mx-auto text-center")}>
      <Kicker>{kicker}</Kicker>
      <h2 id={id} className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus-visible:outline-offset-4 disabled:opacity-60";

export const buttonStyles = {
  primary: cx(
    base,
    "bg-gradient-to-r from-electric to-sky px-6 py-3 text-sm text-white shadow-[0_10px_30px_-10px_rgb(0_123_255/0.8)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-10px_rgb(0_217_255/0.7)] active:translate-y-0",
  ),
  secondary: cx(
    base,
    "border border-white/15 bg-white/[0.03] px-6 py-3 text-sm text-white backdrop-blur hover:border-sky/50 hover:bg-sky/10",
  ),
  ghost: cx(base, "border border-sky/25 px-4 py-2 text-[13px] text-sky hover:border-sky/60 hover:bg-sky/10"),
};

/**
 * Botón que abre WhatsApp con un mensaje.
 * Si el número todavía no está configurado, lleva al formulario de contacto.
 */
export function WhatsAppLink({
  message,
  children,
  className,
  icon = true,
  ariaLabel,
  onClick,
}: {
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  message?: string;
  children: ReactNode;
  className?: string;
  icon?: boolean;
  ariaLabel?: string;
}) {
  const url = whatsappUrl(message);
  const content = (
    <>
      {icon && <MessageCircle aria-hidden className="h-4 w-4 shrink-0" />}
      {children}
    </>
  );
  if (!url) {
    return (
      <a href="#contacto" className={className} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel} onClick={onClick}>
      {content}
    </a>
  );
}
