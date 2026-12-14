"use client";

import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { AlertCircle, ChevronDown, Lock, Send } from "lucide-react";
import { formBudgetOptions, formServiceOptions } from "@/data/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { buttonStyles, cx } from "@/components/ui";

type Field = "nombre" | "negocio" | "rubro" | "telefono" | "email" | "servicio" | "presupuesto" | "descripcion";
type Errors = Partial<Record<Field, string>>;

const required: Field[] = ["nombre", "negocio", "rubro", "telefono", "servicio", "descripcion"];

function validate(data: Record<Field, string>): Errors {
  const e: Errors = {};
  for (const f of required) if (!data[f].trim()) e[f] = "Este campo es obligatorio.";
  if (data.telefono.trim() && data.telefono.replace(/\D/g, "").length < 8)
    e.telefono = "Ingresá un teléfono válido, con código de área.";
  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    e.email = "Revisá el formato del email.";
  if (data.descripcion.trim() && data.descripcion.trim().length < 10)
    e.descripcion = "Contanos un poco más (al menos 10 caracteres).";
  return e;
}

function buildMessage(d: Record<Field, string>) {
  const lines = [
    "Hola, ClikearWeb. Quiero solicitar un presupuesto.",
    "",
    `*Nombre:* ${d.nombre.trim()}`,
    `*Negocio:* ${d.negocio.trim()}`,
    `*Rubro:* ${d.rubro.trim()}`,
    `*Teléfono:* ${d.telefono.trim()}`,
  ];
  if (d.email.trim()) lines.push(`*Email:* ${d.email.trim()}`);
  lines.push(`*Servicio de interés:* ${d.servicio}`);
  if (d.presupuesto) lines.push(`*Presupuesto aproximado:* ${d.presupuesto}`);
  lines.push("", "*Proyecto:*", d.descripcion.trim());
  return lines.join("\n");
}

export function QuoteForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState<string | null>(null);

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const data = Object.fromEntries(
      (["nombre", "negocio", "rubro", "telefono", "email", "servicio", "presupuesto", "descripcion"] as Field[]).map((k) => [
        k,
        String(fd.get(k) ?? ""),
      ]),
    ) as Record<Field, string>;

    const e = validate(data);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      setNotice(null);
      ev.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const url = whatsappUrl(buildMessage(data));
    if (!url) {
      setNotice(
        "Todavía no está configurado el número de WhatsApp de ClikearWeb. Tus datos no se enviaron ni se guardaron.",
      );
      return;
    }
    setNotice("Abrimos WhatsApp con tu mensaje listo. Solo tenés que tocar enviar.");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form noValidate onSubmit={onSubmit} className="card glow-border grid gap-5 p-6 sm:grid-cols-2 sm:p-9" aria-describedby="form-privacidad">
      <Input name="nombre" label="Nombre y apellido" required autoComplete="name" error={errors.nombre} />
      <Input name="negocio" label="Nombre del negocio" required autoComplete="organization" error={errors.negocio} />
      <Input name="rubro" label="Rubro" required placeholder="Ej.: peluquería, gastronomía, indumentaria" error={errors.rubro} />
      <Input name="telefono" label="Teléfono" required type="tel" autoComplete="tel" inputMode="tel" placeholder="Con código de área" error={errors.telefono} />
      <Input name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <Select name="servicio" label="Servicio de interés" required options={formServiceOptions} error={errors.servicio} />
      <Select name="presupuesto" label="Presupuesto aproximado" options={formBudgetOptions} className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <Label htmlFor="descripcion" required>
          Descripción del proyecto
        </Label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows={5}
          required
          aria-invalid={!!errors.descripcion}
          aria-describedby={errors.descripcion ? "descripcion-error" : undefined}
          placeholder="Contanos qué hace tu negocio y qué te gustaría lograr."
          className={fieldClass(!!errors.descripcion)}
        />
        <FieldError id="descripcion-error" msg={errors.descripcion} />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-privacidad" className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:max-w-sm">
          <Lock aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Tus datos se usan solo para responder tu consulta. No los guardamos en ningún lado: el formulario arma un
          mensaje de WhatsApp que vos decidís enviar.
        </p>
        <button type="submit" className={cx(buttonStyles.primary, "shrink-0")}>
          <Send aria-hidden className="h-4 w-4" />
          Enviar por WhatsApp
        </button>
      </div>
      <p role="status" aria-live="polite" className={cx("text-sm sm:col-span-2", notice ? "text-sky" : "sr-only")}>
        {notice}
      </p>
    </form>
  );
}

function fieldClass(invalid: boolean) {
  return cx(
    "mt-2 w-full rounded-xl border bg-ink/60 px-4 py-3 text-[15px] text-white placeholder:text-muted/60 transition focus:outline-none focus:ring-2",
    invalid ? "border-red-400/70 focus:ring-red-400/40" : "border-white/10 hover:border-white/20 focus:border-sky/60 focus:ring-sky/25",
  );
}

function Label({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: string }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-white/90">
      {children}
      {required ? (
        <span className="text-cyan" aria-hidden>
          {" "}*
        </span>
      ) : (
        <span className="text-muted"> (opcional)</span>
      )}
    </label>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
      <AlertCircle aria-hidden className="h-3.5 w-3.5" />
      {msg}
    </p>
  );
}

function Input({
  name,
  label,
  error,
  required,
  className,
  ...rest
}: { name: Field; label: string; error?: string; required?: boolean; className?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={fieldClass(!!error)}
        {...rest}
      />
      <FieldError id={`${name}-error`} msg={error} />
    </div>
  );
}

function Select({
  name,
  label,
  options,
  error,
  required,
  className,
}: { name: Field; label: string; options: string[]; error?: string; required?: boolean; className?: string }) {
  return (
    <div className={className}>
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <div className="relative">
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cx(fieldClass(!!error), "appearance-none pr-10")}
      >
        <option value="" disabled={required}>
          {required ? "Elegí una opción" : "Prefiero no decirlo"}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-navy">
            {o}
          </option>
        ))}
      </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-muted" />
      </div>
      <FieldError id={`${name}-error`} msg={error} />
    </div>
  );
}
