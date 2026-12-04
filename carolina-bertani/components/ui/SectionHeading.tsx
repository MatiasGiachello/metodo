import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "items-start";
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow ? <p className="text-eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="text-h2 text-balance">
        {title}
      </h2>
      {subtitle ? <p className="text-body max-w-prose text-cocoa-600">{subtitle}</p> : null}
    </div>
  );
}
