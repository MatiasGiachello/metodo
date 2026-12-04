import { Building2, MapPin } from "lucide-react";
import { hero } from "@/content/site";
import { ArchImage } from "./ui/ArchImage";
import { Container } from "./ui/Container";
import { IconBadge } from "./ui/IconBadge";
import { PrimaryCtas } from "./ui/PrimaryCtas";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="bg-linear-to-b from-cream-100 to-blush-100 pb-18 pt-8 md:pb-24 md:pt-14 lg:flex lg:min-h-[88vh] lg:items-center lg:py-16"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col items-start gap-6 lg:col-span-7 lg:gap-7 lg:pr-4">
            <p className="inline-flex items-center gap-2 rounded-full bg-blush-100 px-4 py-2 text-[0.8125rem] font-semibold sm:text-sm leading-tight text-rose-600">
              <MapPin aria-hidden="true" size={16} strokeWidth={1.75} className="shrink-0" />
              {hero.eyebrow}
            </p>

            <h1 id="hero-titulo" className="text-h1 max-w-[13ch] lg:max-w-[14ch]">
              {hero.titleBefore}
              <em className="relative inline-block whitespace-nowrap text-rose-600">
                {hero.titleHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 16"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-3 w-full fill-none stroke-blush-300"
                >
                  <path
                    d="M3 11.5C32 6.5 64 4.8 98 5.6c33 .8 66 2.6 99 5.9"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </em>
              {hero.titleAfter}
            </h1>

            <p className="max-w-[34rem] text-lg leading-relaxed text-cocoa-600 lg:text-xl">{hero.subtitle}</p>

            <PrimaryCtas className="w-full pt-1" />

            <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] font-medium text-cocoa-600">
              {hero.trust.map((item, i) => (
                <li key={item} className="flex items-center gap-3">
                  {i > 0 ? <span aria-hidden="true" className="size-2 rounded-full bg-blush-300" /> : null}
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            {/* TODO: reemplazar por foto propia autorizada */}
            <ArchImage
              src="/images/hero-placeholder.svg"
              alt={hero.imageAlt}
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 70vw, 90vw"
              priority
              className="mx-auto w-[calc(100%-1rem)] translate-x-2 md:w-[70%] lg:w-full lg:translate-x-0"
            >
              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-float border border-line bg-cream-50 p-4 pr-6 shadow-card md:-left-8 md:bottom-10">
                <IconBadge icon={Building2} />
                <p className="flex flex-col">
                  <span className="font-serif text-2xl font-medium leading-tight text-cocoa-900">
                    {hero.floatingCard.value}
                  </span>
                  <span className="text-sm leading-snug text-cocoa-600">{hero.floatingCard.label}</span>
                </p>
              </div>
            </ArchImage>
          </div>
        </div>
      </Container>
    </section>
  );
}
