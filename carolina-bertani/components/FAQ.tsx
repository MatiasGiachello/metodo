"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { faq } from "@/content/site";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <Section id="preguntas" labelledBy="preguntas-titulo">
      <SectionHeading id="preguntas-titulo" eyebrow={faq.eyebrow} title={faq.title} align="center" />
      <div className="mx-auto mt-12 max-w-faq lg:mt-16">
        <ul className="divide-y divide-line border-y border-line">
          {faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            const buttonId = `${baseId}-pregunta-${i}`;
            const panelId = `${baseId}-respuesta-${i}`;
            return (
              <li key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex min-h-11 w-full items-center justify-between gap-6 py-6 text-left font-serif text-xl font-medium leading-snug text-cocoa-900 transition-colors duration-200 ease-out hover:text-rose-600"
                  >
                    {item.question}
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-blush-100 text-rose-600 transition-transform duration-200 ease-out ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Plus size={20} strokeWidth={1.75} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-body max-w-prose pb-6 pr-16 text-cocoa-600">{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
