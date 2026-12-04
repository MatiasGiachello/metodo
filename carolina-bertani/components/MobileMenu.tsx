"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { ctas, nav, site } from "@/content/site";
import { portalUrl, telHref } from "@/lib/links";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { Wordmark } from "./ui/Wordmark";

const PANEL_ID = "menu-mobile";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const focusables = () =>
      Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
    focusables()[0]?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // Si se agranda la ventana a desktop, el menú se cierra.
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onResize = () => desktop.matches && setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label="Abrir menú"
        onClick={() => setOpen(true)}
        className="inline-flex size-12 items-center justify-center rounded-full text-cocoa-900 transition-colors duration-200 ease-out hover:bg-blush-100"
      >
        <Menu aria-hidden="true" size={26} strokeWidth={1.75} />
      </button>

      <div
        ref={panelRef}
        id={PANEL_ID}
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        hidden={!open}
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-cream-100"
      >
        <Container className="flex h-16 shrink-0 items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)} aria-label={`${site.name}, ir al inicio`}>
            <Wordmark />
          </Link>
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar menú"
            className="inline-flex size-12 items-center justify-center rounded-full text-cocoa-900 transition-colors duration-200 ease-out hover:bg-blush-100"
          >
            <X aria-hidden="true" size={26} strokeWidth={1.75} />
          </button>
        </Container>

        <Container className="flex flex-1 flex-col justify-between gap-10 pb-8 pt-6">
          <nav aria-label="Menú mobile">
            <ul className="flex flex-col gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={`/${item.href}`}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-serif text-[28px] font-medium leading-tight text-cocoa-900 transition-colors duration-200 ease-out hover:text-rose-600"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {portalUrl ? (
                <li>
                  <a
                    href={portalUrl}
                    target="_blank"
                    rel="noopener"
                    className="block py-3 font-serif text-[28px] font-medium leading-tight text-cocoa-900 transition-colors duration-200 ease-out hover:text-rose-600"
                  >
                    {ctas.portal}
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <a
              href={telHref}
              className="inline-flex min-h-11 items-center gap-3 font-medium text-cocoa-900"
            >
              <Phone aria-hidden="true" size={20} strokeWidth={1.75} className="text-rose-600" />
              {site.phoneDisplay}
            </a>
            <Button href="/#contacto" fullWidth arrow>
              {ctas.primary}
            </Button>
          </div>
        </Container>
      </div>
    </>
  );
}
