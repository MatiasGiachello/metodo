"use client";

import { useEffect, useState } from "react";
import { ctas } from "@/content/site";
import { whatsappHref } from "@/lib/links";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/** Botón flotante. Se oculta mientras el formulario de contacto está en pantalla. */
export function WhatsAppButton() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const form = document.getElementById("formulario-contacto");
    if (!form || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  if (!whatsappHref) return null;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener"
      aria-label={ctas.whatsapp}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-6 right-6 z-30 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-whatsapp transition-[opacity,transform] duration-200 ease-out hover:scale-105 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
