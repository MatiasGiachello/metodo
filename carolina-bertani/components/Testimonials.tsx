import { testimonials } from "@/content/site";
import { Card } from "./ui/Card";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export function Testimonials() {
  return (
    <Section labelledBy="opiniones-titulo" tone="sand">
      <SectionHeading id="opiniones-titulo" eyebrow={testimonials.eyebrow} title={testimonials.title} />
      <ul className="mt-12 grid grid-cols-1 gap-4 md:gap-6 lg:mt-16 lg:grid-cols-3">
        {testimonials.items.map((item, i) => (
          <Reveal as="li" key={item.author} index={i}>
            <Card as="figure" className="flex h-full flex-col gap-4">
              <span aria-hidden="true" className="-mb-3 block h-10 font-serif text-7xl leading-none text-blush-300">
                “
              </span>
              <blockquote className="flex-1 text-[1.0625rem] leading-relaxed text-cocoa-900">
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="border-t border-line pt-4 text-sm font-medium text-cocoa-600">
                {item.author}
              </figcaption>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
