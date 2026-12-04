import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { isPending, site } from "@/content/site";
import { siteUrl } from "@/lib/links";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const title = "Administración de consorcios en Flores, CABA | Carolina Bertani";
const description =
  "Administración de consorcios en Flores con más de 15 años de trayectoria y +40 consorcios. Expensas claras, rendición de cuentas y atención personal. Pedí tu propuesta.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: site.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#FBF6F0",
};

/** JSON-LD de LocalBusiness: solo incluye datos confirmados (sin "[COMPLETAR"). */
function buildJsonLd() {
  const confirmedAreas = site.areas.filter((area) => !isPending(area));
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.cityShort,
    addressCountry: site.address.country,
  };
  if (!isPending(site.address.postalCode)) address.postalCode = site.address.postalCode;

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.description,
    telephone: site.phoneInternational,
    email: site.email,
    address,
    areaServed: confirmedAreas.map((area) => `${area}, ${site.address.city}`).join("; "),
    url: siteUrl,
  };
  if (!isPending(site.hours)) data.openingHours = site.hours;
  return data;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only rounded-full bg-rose-600 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
