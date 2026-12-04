import { site } from "@/content/site";

type WordmarkProps = { tone?: "dark" | "light"; className?: string };

/** Wordmark provisorio hasta tener el logo en SVG. [COMPLETAR: logo en SVG] */
export function Wordmark({ tone = "dark", className = "" }: WordmarkProps) {
  const main = tone === "dark" ? "text-cocoa-900" : "text-cream-100";
  const sub = tone === "dark" ? "text-cocoa-600" : "text-blush-200";
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className={`font-serif text-[22px] font-medium tracking-[-0.01em] ${main}`}>
        {site.shortName}
      </span>
      <span className={`mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] ${sub}`}>
        Administración de consorcios
      </span>
    </span>
  );
}
