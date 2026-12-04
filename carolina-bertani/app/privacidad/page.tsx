import Link from "next/link";
import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Política de privacidad | ${site.shortName}`,
  description: `Cómo ${site.name} trata los datos que nos enviás por el formulario de contacto.`,
  alternates: { canonical: "/privacidad" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <Section labelledBy="privacidad-titulo">
      <SectionHeading id="privacidad-titulo" eyebrow="Legal" title="Política de privacidad" />
      <div className="text-body mt-10 flex max-w-prose flex-col gap-5">
        <p>
          Los datos que completás en el formulario de contacto (nombre, teléfono, email, dirección del
          edificio y mensaje) se usan únicamente para responder tu pedido de propuesta. No los compartimos
          con terceros.
        </p>
        <p>
          Los datos se guardan solo durante el tiempo necesario para responder tu consulta y, si contratás
          la administración, para la gestión del consorcio. Tratamos tus datos según la Ley 25.326 de
          Protección de Datos Personales.
        </p>
        <p>
          La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley 25.326,
          tiene la atribución de atender las denuncias y reclamos que se presenten por incumplimiento de las
          normas sobre protección de datos personales.
        </p>
        <p>
          Para consultar, modificar o eliminar tus datos, escribinos a{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-rose-600 underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <p>
          <Link href="/" className="font-semibold text-rose-600 underline underline-offset-4">
            Volver al inicio
          </Link>
        </p>
      </div>
    </Section>
  );
}
