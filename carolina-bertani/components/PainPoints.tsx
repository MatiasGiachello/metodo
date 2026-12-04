import { Check } from "lucide-react";
import { painPoints } from "@/content/site";
import { Card } from "./ui/Card";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export function PainPoints() {
  return (
    <Section labelledBy="dolores-titulo">
      <SectionHeading id="dolores-titulo" eyebrow={painPoints.eyebrow} title={painPoints.title} />
      <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:mt-16">
        {painPoints.items.map((item, i) => (
          <Reveal as="li" key={item.pain} index={i}>
            <Card className="flex h-full flex-col gap-5">
              <p className="font-serif text-xl font-medium leading-snug text-cocoa-900">
                “{item.pain}”
              </p>
              <p className="flex gap-3 border-t border-line pt-5 text-base leading-relaxed text-cocoa-900">
                <Check aria-hidden="true" size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-rose-600" />
                {item.answer}
              </p>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
