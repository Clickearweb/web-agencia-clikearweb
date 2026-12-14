import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { plansNote } from "@/data/plans";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: `Condiciones generales de uso del sitio y de contratación de servicios de ${site.name}.`,
  alternates: { canonical: "/terminos" },
};

export default function TerminosPage() {
  return (
    <LegalLayout title="Términos y condiciones" updated="diciembre de 2026">
      <section>
        <h2>1. Uso del sitio</h2>
        <p>
          Este sitio presenta los servicios de {site.name} · {site.tagline}. La información publicada es de carácter
          informativo y no constituye una oferta cerrada: cada trabajo se confirma mediante un presupuesto acordado con
          el cliente.
        </p>
      </section>
      <section>
        <h2>2. Precios</h2>
        <p>{plansNote}</p>
        <p className="mt-3">
          Los valores se expresan en pesos argentinos y pueden actualizarse. El precio final es el que figura en el
          presupuesto aceptado.
        </p>
      </section>
      <section>
        <h2>3. Presupuestos y pagos</h2>
        <p>
          Habitualmente se abona un 50 % de anticipo para comenzar y el saldo al momento de la entrega, según las
          condiciones acordadas en cada presupuesto. El alcance, las rondas de modificaciones incluidas y los plazos
          estimados se detallan en cada propuesta.
        </p>
      </section>
      <section>
        <h2>4. Servicios de terceros</h2>
        <p>
          Dominio, alojamiento, licencias y otros servicios de terceros no están incluidos salvo que el presupuesto lo
          indique. Su funcionamiento depende de cada proveedor.
        </p>
      </section>
      <section>
        <h2>5. Portfolio</h2>
        <p>
          Los proyectos del portfolio se muestran como ejemplos de nuestro trabajo, con capturas reales de sus sitios. Las
          funciones indicadas como “en desarrollo” todavía no están publicadas.
        </p>
      </section>
      <section>
        <h2>6. Propiedad intelectual</h2>
        <p>
          Los textos, diseños y la marca {site.name} de este sitio no pueden reproducirse sin autorización. Las marcas y
          contenidos de los proyectos del portfolio pertenecen a sus respectivos titulares.
        </p>
      </section>
      <section>
        <h2>7. Cambios</h2>
        <p>
          Podemos actualizar estos términos. La versión vigente es la publicada en esta página. Se rigen por las leyes de
          la República Argentina.
        </p>
      </section>
    </LegalLayout>
  );
}
