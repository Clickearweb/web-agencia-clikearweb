import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo ${site.name} trata los datos que compartís al hacer una consulta.`,
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <LegalLayout title="Política de privacidad" updated="diciembre de 2026">
      <section>
        <h2>1. Quiénes somos</h2>
        <p>
          {site.name} · {site.tagline} es un estudio de diseño web y marketing digital con base en {site.location}. Esta
          política explica qué pasa con la información que compartís al usar este sitio.
        </p>
      </section>
      <section>
        <h2>2. Qué datos recibimos</h2>
        <p>
          Este sitio no tiene una base de datos ni guarda la información que escribís en el formulario de contacto. Al
          enviarlo, el formulario arma un mensaje y abre WhatsApp en tu dispositivo: vos decidís si lo enviás. Solo
          recibimos los datos que efectivamente nos mandes por WhatsApp u otro canal de contacto (por ejemplo, nombre,
          negocio, teléfono, email y la descripción de tu proyecto).
        </p>
      </section>
      <section>
        <h2>3. Para qué los usamos</h2>
        <ul>
          <li>Responder tu consulta y preparar un presupuesto.</li>
          <li>Coordinar el proyecto, si decidís contratarnos.</li>
        </ul>
        <p className="mt-3">No vendemos ni cedemos tus datos a terceros, ni los usamos para enviarte publicidad sin tu permiso.</p>
      </section>
      <section>
        <h2>4. Servicios de terceros</h2>
        <p>
          Las conversaciones por WhatsApp se rigen también por las políticas de privacidad de ese servicio. El proveedor
          de alojamiento del sitio puede registrar datos técnicos básicos (como la dirección IP y el navegador) para que
          el sitio funcione y sea seguro. Este sitio no usa cookies propias de seguimiento ni herramientas de publicidad.
        </p>
      </section>
      <section>
        <h2>5. Tus derechos</h2>
        <p>
          Podés pedirnos en cualquier momento que te informemos qué datos tuyos tenemos, que los corrijamos o que los
          eliminemos, escribiéndonos por los canales de contacto de este sitio. En Argentina, la Ley 25.326 de Protección
          de los Datos Personales reconoce estos derechos.
        </p>
      </section>
      <section>
        <h2>6. Cambios en esta política</h2>
        <p>Si actualizamos esta política, publicaremos la nueva versión en esta misma página con su fecha.</p>
      </section>
    </LegalLayout>
  );
}
