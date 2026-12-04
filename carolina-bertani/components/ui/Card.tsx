import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  /** Elevación y borde rosa al pasar el mouse. */
  interactive?: boolean;
  as?: "div" | "article" | "li" | "figure";
};

export function Card({ children, className = "", interactive = false, as: Tag = "div" }: CardProps) {
  const hover = interactive
    ? "transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-blush-300 hover:shadow-card-hover"
    : "";
  return (
    <Tag
      className={`rounded-card border border-line bg-cream-50 p-6 shadow-card lg:p-7 ${hover} ${className}`}
    >
      {children}
    </Tag>
  );
}
