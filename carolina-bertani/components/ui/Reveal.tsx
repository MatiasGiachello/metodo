"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Posición en una grilla, para el escalonado de 80 ms entre cards. */
  index?: number;
  className?: string;
  as?: "div" | "li";
};

const delays = [
  "delay-0",
  "delay-[80ms]",
  "delay-[160ms]",
  "delay-[240ms]",
  "delay-[320ms]",
  "delay-[400ms]",
];

/**
 * Fade + 16 px hacia arriba al entrar en pantalla.
 * Sin JavaScript o con prefers-reduced-motion, el contenido se ve siempre.
 */
export function Reveal({ children, index = 0, className = "", as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    // Lo que ya está en pantalla al cargar no se anima.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = "shown";
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-reveal="" className={`${delays[index % delays.length]} ${className}`}>
      {children}
    </Tag>
  );
}
