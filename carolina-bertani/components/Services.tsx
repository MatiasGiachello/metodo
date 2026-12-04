import { services } from "@/content/site";
import { Card } from "./ui/Card";
import { IconBadge } from "./ui/IconBadge";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export function Services() {
  return (
    <Section id="servicios" labelledBy="servicios-titulo" tone="sand">
      <SectionHeading
        id="servicios-titulo"
        eyebrow={services.eyebrow}
        title={services.title}
        subtitle={services.subtitle}
      />
      <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:mt-16 lg:grid-cols-3">
        {services.items.map((service, i) => (
          <Reveal as="li" key={service.title} index={i}>
            <Card interactive className="flex h-full flex-col gap-5">
              <IconBadge icon={service.icon} />
              <div className="flex flex-col gap-2">
                <h3 className="text-h3">{service.title}</h3>
                <p className="text-body-secondary">{service.text}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
