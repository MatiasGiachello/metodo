"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ctas, nav, site } from "@/content/site";
import { portalUrl, whatsappHref } from "@/lib/links";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";
import { Wordmark } from "./ui/Wordmark";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Borde y blur a partir de los 8 px de scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Link activo según la sección visible.
  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ease-out ${
        scrolled ? "border-line bg-cream-100/90 backdrop-blur-sm" : "border-transparent bg-cream-100"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-18">
        <Link href="/" className="-my-2 py-2" aria-label={`${site.name}, ir al inicio`}>
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={`/${item.href}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex min-h-11 items-center whitespace-nowrap border-b-2 text-[0.9375rem] font-medium leading-none transition-colors duration-200 ease-out hover:border-blush-300 ${
                      isActive ? "border-blush-300 text-cocoa-900" : "border-transparent text-cocoa-900"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 xl:flex">
          {portalUrl ? (
            <Button href={portalUrl} variant="text" size="sm" external>
              {ctas.portal}
            </Button>
          ) : null}
          <Button href="/#contacto" size="sm">
            {ctas.primaryShort}
          </Button>
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener"
              aria-label={ctas.whatsapp}
              className="inline-flex size-12 items-center justify-center rounded-full text-whatsapp transition-colors duration-200 ease-out hover:bg-blush-100"
            >
              <WhatsAppIcon className="size-6" />
            </a>
          ) : null}
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
