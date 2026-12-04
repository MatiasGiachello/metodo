/**
 * Todos los datos y textos del negocio.
 * Los valores pendientes se guardan como "[COMPLETAR: …]" para que se vean en
 * pantalla y se puedan buscar fácilmente (buscá "[COMPLETAR" en el proyecto).
 */

import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CalendarCheck,
  ReceiptText,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

export const PENDING_PREFIX = "[COMPLETAR";

/** Devuelve true si el valor todavía es un marcador "[COMPLETAR: …]". */
export function isPending(value: string): boolean {
  return value.includes(PENDING_PREFIX);
}

export const site = {
  name: "Administración Carolina Bertani",
  shortName: "Carolina Bertani",
  professionalTitle: "Lic. Carolina Bertani",
  tagline: "Administración de consorcios en Flores, CABA",
  description:
    "Administración de consorcios de propiedad horizontal en Flores, CABA.",
  years: "+15",
  buildings: "+40",
  rpa: "10795",
  phoneDisplay: "11 6749-6413",
  phoneHref: "tel:+5491167496413",
  phoneInternational: "+54 9 11 6749-6413",
  phone2Display: "11 5370-9625",
  phone2Href: "tel:+541153709625",
  phone2International: "+54 11 5370-9625",
  /** WhatsApp en formato internacional sin "+" (se puede pisar con NEXT_PUBLIC_WHATSAPP_NUMBER). */
  whatsappNumber: "5491167496413",
  whatsappDisplay: "11 6749-6413",
  urgencyPhoneDisplay: "11 2381-4439",
  urgencyPhoneHref: "tel:+5491123814439",
  email: "adm.consorcioscb@gmail.com",
  address: {
    street: "Av. Rivadavia 6242, 3° F",
    neighborhood: "Flores",
    city: "Ciudad Autónoma de Buenos Aires",
    cityShort: "CABA",
    postalCode: "1406",
    country: "AR",
  },
  hours: "Atención al público de 9 a 12 h · Administración de 9 a 16 h",
  hoursLines: ["Atención al público: de 9 a 12 h", "Administración: de 9 a 16 h"],
  areas: ["Flores", "Caballito", "Belgrano"],
} as const;

export type NavItem = { label: string; href: `#${string}` };

export const nav: readonly NavItem[] = [
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo trabajamos", href: "#como-trabajamos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Preguntas frecuentes", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export const ctas = {
  primary: "Pedí una propuesta para tu edificio",
  primaryShort: "Pedí una propuesta",
  whatsapp: "Escribinos por WhatsApp",
  phoneFallback: `Llamanos al ${site.phoneDisplay}`,
  portal: "Portal de propietarios",
} as const;

/** Fotos de stock libres de uso (licencia Unsplash). Reemplazables por fotos propias. */
export const images = {
  hero: "/images/hero-edificio.jpg",
  about: "/images/nosotros-entrada.jpg",
  howItWorks: "/images/como-trabajamos-mesa.jpg",
} as const;

export const hero = {
  eyebrow: "Administración de consorcios en Flores, CABA",
  titleBefore: "Tu edificio, ",
  titleHighlight: "ordenado",
  titleAfter: " y con cuentas claras.",
  subtitle:
    "Hace más de 15 años que administramos consorcios con expensas que se entienden, reclamos que se responden y rendiciones de cuentas al día.",
  trust: [
    `${site.years} años de trayectoria`,
    `${site.buildings} consorcios`,
    `Matrícula RPA ${site.rpa}`,
  ],
  floatingCard: { value: `${site.buildings} consorcios`, label: "confían en nosotros" },
  imageAlt:
    "Edificio de departamentos con balcones iluminado por el sol de la tarde",
} as const;

export const stats: readonly { value: string; label: string }[] = [
  { value: site.years, label: "años administrando consorcios" },
  { value: site.buildings, label: "consorcios administrados" },
  { value: site.rpa, label: "matrícula RPA" },
  { value: site.address.neighborhood, label: "oficina propia en Av. Rivadavia" },
];

export const painPoints = {
  eyebrow: "Por qué cambiar",
  title: "Cambiar de administración es más simple de lo que parece.",
  items: [
    {
      pain: "No entiendo qué pago en las expensas.",
      answer:
        "Liquidaciones claras, con cada gasto detallado y sus comprobantes a disposición.",
    },
    {
      pain: "Hago un reclamo y nadie responde.",
      answer:
        "Un canal directo con la administración y seguimiento de cada pedido hasta que se resuelve.",
    },
    {
      pain: "Nunca vemos la rendición de cuentas.",
      answer: "Rendición de cuentas ordenada y explicada en cada asamblea.",
    },
    {
      pain: "El mantenimiento siempre se posterga.",
      answer:
        "Mantenimiento preventivo planificado y proveedores con presupuestos comparados.",
    },
  ],
} as const;

export type Service = { icon: LucideIcon; title: string; text: string };

// TODO: confirmar con Carolina la lista exacta de servicios.
export const services = {
  eyebrow: "Servicios",
  title: "Todo lo que tu consorcio necesita, en un solo lugar.",
  subtitle: "Administramos todo tipo de consorcios en Flores y alrededores.",
  items: [
    {
      icon: Building2,
      title: "Administración integral",
      text: "Gestión diaria del edificio, pagos, cobranzas y documentación del consorcio.",
    },
    {
      icon: ReceiptText,
      title: "Liquidación de expensas",
      text: "Liquidaciones mensuales claras, fondo de reserva y control de morosidad.",
    },
    {
      icon: Wrench,
      title: "Mantenimiento",
      text: "Mantenimiento preventivo y correctivo, con proveedores de confianza y presupuestos comparados.",
    },
    {
      icon: Users,
      title: "Personal del edificio",
      text: "Liquidación de sueldos y cargas sociales del encargado y del personal.",
    },
    {
      icon: ShieldCheck,
      title: "Seguros y cumplimiento",
      text: "Seguro del edificio, controles y certificaciones obligatorias al día.",
    },
    {
      icon: CalendarCheck,
      title: "Asambleas y consejo",
      text: "Convocatoria, actas y acompañamiento al consejo de administración.",
    },
  ] satisfies Service[],
} as const;

export const howItWorks = {
  eyebrow: "Cómo es el cambio",
  title: "Pasar a una nueva administración, paso a paso.",
  imageAlt:
    "Mesa de reunión luminosa con sillas, junto a un ventanal",
  steps: [
    {
      title: "Nos contactás",
      text: "Contanos sobre tu edificio por WhatsApp, teléfono o el formulario.",
    },
    {
      title: "Conocemos el edificio",
      text: "Visitamos el consorcio y relevamos su situación.",
    },
    {
      title: "Te enviamos la propuesta",
      text: "Honorarios y alcance, listos para presentar al consejo.",
    },
    {
      title: "Se aprueba en asamblea",
      text: "La asamblea decide el cambio según el reglamento de copropiedad.",
    },
    {
      title: "Traspaso ordenado",
      text: "Recibimos la documentación y nos ocupamos de todo desde el primer mes.",
    },
  ],
} as const;

export const about = {
  eyebrow: "Quiénes somos",
  title: "Una administración con nombre y apellido.",
  paragraph:
    "Detrás de cada consorcio está la Lic. Carolina Bertani, que hace más de 15 años administra edificios en Flores con un trato cercano y cuentas transparentes. Licenciada y con matrícula RPA 10795, acompaña personalmente a cada consejo de administración: conoce cada edificio, responde cada consulta y rinde cuentas con claridad.",
  values: [
    "Transparencia en cada peso",
    "Respuesta y seguimiento",
    "Trato personal, sin intermediarios",
  ],
  badge: `Matrícula RPA ${site.rpa}`,
  imageAlt:
    "Entrada de un edificio con escalera, macetas y flores rosas en el balcón",
} as const;

export const testimonials = {
  eyebrow: "Opiniones",
  title: "Lo que dicen los propietarios.",
  // PLACEHOLDER: reemplazar por opiniones reales de propietarios, con autorización por escrito.
  items: [
    {
      quote:
        "Por primera vez entiendo la liquidación de expensas. Cualquier duda, me la responden.",
      author: "Propietaria, Flores",
    },
    {
      quote:
        "Desde el cambio de administración, el mantenimiento del edificio está al día.",
      author: "Miembro del consejo, Flores",
    },
    {
      quote:
        "Se nota el orden: las asambleas son claras y las cuentas están siempre disponibles.",
      author: "Propietario, Flores",
    },
  ],
} as const;

export const faq = {
  eyebrow: "Preguntas frecuentes",
  title: "Lo que más nos consultan.",
  items: [
    {
      question: "¿Cómo se cambia de administrador?",
      answer:
        "La designación y remoción del administrador la decide la asamblea de propietarios, con las mayorías que fija el reglamento de copropiedad. Te acompañamos con la propuesta para presentarla.",
    },
    {
      question: "¿Qué necesita la asamblea para aprobar el cambio?",
      answer:
        "Convocatoria en forma, el quórum que indique el reglamento y la propuesta de la nueva administración. Te ayudamos a prepararla.",
    },
    {
      question: "¿Qué incluyen los honorarios?",
      answer:
        "Dependen del tamaño y las características del edificio. Te enviamos una propuesta a medida con el detalle de lo que incluye.",
    },
    {
      question: "¿Cómo se pagan las expensas?",
      answer:
        "Cada propietario recibe su liquidación de expensas a través de AdminProp y las paga por transferencia bancaria.",
    },
    {
      question: "¿Qué pasa si hay una urgencia fuera de horario?",
      answer: "Fuera del horario de oficina contamos con un teléfono para urgencias: 11 2381-4439.",
    },
    {
      question: "¿En qué zonas trabajan?",
      answer:
        "Nuestra oficina está en Flores y administramos consorcios en Flores, Caballito, Belgrano y otros barrios de la Ciudad de Buenos Aires.",
    },
  ],
} as const;

export const contact = {
  title: "Pedí una propuesta para tu edificio",
  text: "Contanos sobre tu consorcio y te respondemos con una propuesta a medida.",
  submit: "Enviar pedido de propuesta",
  submitting: "Enviando…",
  note: "Te respondemos a la brevedad. No compartimos tus datos.",
  successTitle: "¡Gracias! Recibimos tu pedido.",
  successText:
    "Vamos a revisar los datos de tu edificio y te contactamos a la brevedad.",
  errorTitle: "No pudimos enviar el formulario.",
  errorText: "Podés escribirnos directamente por WhatsApp o por mail:",
  unitsOptions: ["Hasta 10", "11 a 30", "31 a 60", "Más de 60"],
  roleOptions: ["Propietario/a", "Miembro del consejo", "Inquilino/a", "Otro"],
} as const;

export const footer = {
  mapsLabel: "Cómo llegar",
  privacy: "Política de privacidad",
} as const;
