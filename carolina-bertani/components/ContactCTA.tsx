import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { contact, site } from "@/content/site";
import { mailtoHref, mapsHref, telHref, whatsappHref } from "@/lib/links";
import { ContactForm } from "./ContactForm";
import { Container } from "./ui/Container";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

type ContactItem = { icon: ReactNode; label: string; value: string; href?: string; external?: boolean };

const iconClass = "text-rose-600";

const items: ContactItem[] = [
  {
    icon: <Phone aria-hidden="true" size={20} strokeWidth={1.75} className={iconClass} />,
    label: "Teléfono",
    value: site.phoneDisplay,
    href: telHref,
  },
  {
    icon: <Phone aria-hidden="true" size={20} strokeWidth={1.75} className={iconClass} />,
    label: "Otro teléfono",
    value: site.phone2Display,
    href: site.phone2Href,
  },
  {
    icon: <WhatsAppIcon className="size-5 text-whatsapp" />,
    label: "WhatsApp",
    value: site.whatsappDisplay,
    href: whatsappHref ?? undefined,
    external: true,
  },
  {
    icon: <Mail aria-hidden="true" size={20} strokeWidth={1.75} className={iconClass} />,
    label: "Email",
    value: site.email,
    href: mailtoHref,
  },
  {
    icon: <MapPin aria-hidden="true" size={20} strokeWidth={1.75} className={iconClass} />,
    label: "Oficina",
    value: `${site.address.street}, ${site.address.neighborhood}, ${site.address.cityShort}`,
    href: mapsHref,
    external: true,
  },
  {
    icon: <Clock aria-hidden="true" size={20} strokeWidth={1.75} className={iconClass} />,
    label: "Horario",
    value: site.hours,
  },
  {
    icon: <Phone aria-hidden="true" size={20} strokeWidth={1.75} className={iconClass} />,
    label: "Urgencias fuera de horario",
    value: site.urgencyPhoneDisplay,
    href: site.urgencyPhoneHref,
  },
];

export function ContactCTA() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="scroll-mt-16 bg-cream-200 py-18 md:py-24 lg:scroll-mt-18 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 rounded-block bg-blush-200 px-3 pb-3 pt-8 md:p-10 lg:grid-cols-12 lg:gap-6 lg:p-14">
          <div className="flex flex-col gap-6 px-3 md:px-0 lg:col-span-5 lg:pr-8">
            <h2 id="contacto-titulo" className="text-h2 text-balance">
              {contact.title}
            </h2>
            <p className="text-body max-w-prose">{contact.text}</p>
            <ul className="mt-2 flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-50">
                    {item.icon}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-cocoa-900">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-base text-cocoa-900 underline decoration-1 underline-offset-4 hover:decoration-2"
                        {...(item.external ? { target: "_blank", rel: "noopener" } : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-base text-cocoa-900">{item.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-card border border-line bg-cream-50 p-5 shadow-card md:p-8 lg:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
