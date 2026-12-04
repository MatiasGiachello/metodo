import Link from "next/link";
import type { ReactNode } from "react";
import { cacheLife } from "next/cache";
import { footer, nav, site } from "@/content/site";
import { mailtoHref, mapsHref, telHref, whatsappHref } from "@/lib/links";
import { Container } from "./ui/Container";
import { Wordmark } from "./ui/Wordmark";

const linkClass =
  "inline-flex min-h-11 items-center text-cream-100 underline-offset-4 transition-colors duration-200 ease-out hover:text-blush-300 hover:underline";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-blush-200">{title}</h2>
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-cocoa-900 text-cream-100">
      <Container className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:py-20">
        <div className="flex flex-col gap-4">
          <Wordmark tone="light" />
          <p className="text-base leading-relaxed text-cream-100">{site.tagline}</p>
          <p className="text-sm text-cream-100">Matrícula RPA {site.rpa}</p>
        </div>

        <Column title="Contacto">
          <ul className="flex flex-col">
            <li>
              <a href={telHref} className={linkClass}>
                Tel. {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.phone2Href} className={linkClass}>
                Tel. {site.phone2Display}
              </a>
            </li>
            <li>
              {whatsappHref ? (
                <a href={whatsappHref} target="_blank" rel="noopener" className={linkClass}>
                  WhatsApp {site.whatsappDisplay}
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center">WhatsApp: {site.whatsappDisplay}</span>
              )}
            </li>
            <li>
              <a href={site.urgencyPhoneHref} className={linkClass}>
                Urgencias: {site.urgencyPhoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailtoHref} className={`${linkClass} break-all`}>
                {site.email}
              </a>
            </li>
          </ul>
        </Column>

        <Column title="Oficina">
          <address className="flex flex-col gap-1 not-italic leading-relaxed">
            <span>{site.address.street}</span>
            <span>
              {site.address.neighborhood}, {site.address.cityShort}
            </span>
            {site.hoursLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <a href={mapsHref} target="_blank" rel="noopener" className={`${linkClass} underline`}>
            {footer.mapsLabel}
          </a>
        </Column>

        <Column title="Navegación">
          <nav aria-label="Pie de página">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={`/${item.href}`} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Column>
      </Container>

      <div className="border-t border-cocoa-600">
        <Container className="flex flex-col gap-2 py-6 text-sm text-cream-100 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {site.name}
          </p>
          <Link href="/privacidad" className={linkClass}>
            {footer.privacy}
          </Link>
        </Container>
      </div>
    </footer>
  );
}
