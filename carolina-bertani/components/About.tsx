import { Check, ShieldCheck } from "lucide-react";
import { about } from "@/content/site";
import { ArchImage } from "./ui/ArchImage";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export function About() {
  return (
    <Section id="nosotros" labelledBy="nosotros-titulo" tone="sand">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          {/* TODO: reemplazar por foto propia autorizada */}
          <ArchImage
            src="/images/sobre-carolina-placeholder.svg"
            alt={about.imageAlt}
            sizes="(min-width: 1024px) 440px, (min-width: 768px) 70vw, 90vw"
            className="mx-auto w-[calc(100%-1rem)] translate-x-2 md:w-[70%] lg:w-full lg:translate-x-0"
          />
        </div>

        <div className="flex flex-col items-start gap-8 lg:col-span-7 lg:pl-16">
          <SectionHeading id="nosotros-titulo" eyebrow={about.eyebrow} title={about.title} />
          <p className="text-body max-w-prose">{about.paragraph}</p>
          <ul className="flex flex-col gap-3">
            {about.values.map((value) => (
              <li key={value} className="flex items-center gap-3 text-body font-medium">
                <Check aria-hidden="true" size={20} strokeWidth={2} className="shrink-0 text-rose-600" />
                {value}
              </li>
            ))}
          </ul>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-cream-50 px-4 py-2.5 text-[0.9375rem] font-medium text-cocoa-900">
            <ShieldCheck aria-hidden="true" size={20} strokeWidth={1.75} className="shrink-0 text-rose-600" />
            {about.badge}
          </p>
        </div>
      </div>
    </Section>
  );
}
