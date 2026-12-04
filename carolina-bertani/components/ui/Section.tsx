import type { ReactNode } from "react";
import { Container } from "./Container";

type Tone = "cream" | "sand";

type SectionProps = {
  /** id del ancla (en español). */
  id?: string;
  /** id del título que nombra la sección (aria-labelledby). */
  labelledBy: string;
  /** cream = cream-100, sand = cream-200. */
  tone?: Tone;
  className?: string;
  children: ReactNode;
};

const toneClasses: Record<Tone, string> = {
  cream: "bg-cream-100",
  sand: "bg-cream-200",
};

export function Section({ id, labelledBy, tone = "cream", className = "", children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-16 py-18 md:py-24 lg:scroll-mt-18 lg:py-32 ${toneClasses[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
