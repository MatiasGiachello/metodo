import { site } from "@/content/site";

/** Número de WhatsApp en formato internacional, sin "+" ni espacios. */
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || site.whatsappNumber).replace(/\D/g, "");
const whatsappMessage =
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ??
  "Hola Carolina, quiero pedir una propuesta para mi edificio.";

/** Link a WhatsApp (número de site.ts, o NEXT_PUBLIC_WHATSAPP_NUMBER si está definida). */
export const whatsappHref: string | null = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
  : null;

export const telHref = site.phoneHref;

export const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent("Pedido de propuesta")}`;

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.street.replace(/, \d+° ?\w+$/, "")}, ${site.address.neighborhood}, ${site.address.city}`,
)}`;

/** Portal de propietarios: solo se muestra si está definido. */
export const portalUrl: string | null = process.env.NEXT_PUBLIC_PORTAL_URL || null;

/** URL pública del sitio, para metadata, sitemap y JSON-LD. */
export const siteUrl: string = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);
