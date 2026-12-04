import Image from "next/image";
import { howItWorks } from "@/content/site";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export function HowItWorks() {
  return (
    <Section id="como-trabajamos" labelledBy="como-trabajamos-titulo">
      <SectionHeading id="como-trabajamos-titulo" eyebrow={howItWorks.eyebrow} title={howItWorks.title} />
      <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          {/* TODO: reemplazar por foto propia autorizada */}
          <div className="relative aspect-3/2 overflow-hidden rounded-card bg-cream-200 lg:sticky lg:top-28">
            <Image
              src="/images/como-trabajamos-placeholder.svg"
              alt={howItWorks.imageAlt}
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="flex flex-col lg:col-span-7 lg:pl-12">
          {howItWorks.steps.map((step, i) => {
            const isLast = i === howItWorks.steps.length - 1;
            return (
              <Reveal as="li" key={step.title} index={i} className="relative flex gap-5 pb-10 last:pb-0">
                {!isLast ? (
                  <span aria-hidden="true" className="absolute left-5.75 top-12 bottom-0 w-0.5 bg-blush-300" />
                ) : null}
                <span
                  aria-hidden="true"
                  className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-rose-600 font-serif text-xl font-medium text-white"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1.5 pt-2.5">
                  <h3 className="text-lg font-semibold leading-snug text-cocoa-900">
                    <span className="sr-only">Paso {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="text-body-secondary max-w-prose">{step.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
