import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "text";
type Size = "md" | "sm";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Muestra la flecha a la derecha (se desplaza 2 px en hover). */
  arrow?: boolean;
  /** Ícono o logo a la izquierda del texto. */
  icon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
};

type LinkProps = CommonProps & {
  href: string;
  /** Abre en otra pestaña (WhatsApp, Maps). */
  external?: boolean;
  "aria-label"?: string;
};

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

export type ButtonProps = LinkProps | NativeButtonProps;

const base =
  "group inline-flex items-center justify-center gap-2.5 text-center font-sans font-semibold leading-tight transition-[color,background-color,border-color,transform] duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "rounded-full bg-rose-600 text-white hover:bg-rose-700 active:scale-[0.98] active:bg-rose-700",
  secondary:
    "rounded-full border-[1.5px] border-cocoa-900 bg-transparent text-cocoa-900 hover:border-rose-600 hover:bg-blush-100 active:scale-[0.98]",
  text: "min-h-11 text-rose-600 underline decoration-1 underline-offset-4 hover:decoration-2",
};

const sizes: Record<Variant, Record<Size, string>> = {
  primary: { md: "min-h-13 px-7 py-3 text-base", sm: "min-h-11 px-5 py-2 text-[0.9375rem]" },
  secondary: { md: "min-h-13 px-6.5 py-3 text-base", sm: "min-h-11 px-5 py-2 text-[0.9375rem]" },
  text: { md: "text-base", sm: "text-[0.9375rem]" },
};

function isLink(rest: object): rest is Omit<LinkProps, keyof CommonProps> {
  return "href" in rest && typeof rest.href === "string";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  icon,
  fullWidth = false,
  className = "",
  ...rest
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[variant][size]} ${fullWidth ? "w-full" : ""} ${className}`;
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          size={18}
          strokeWidth={2}
          className="hidden shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 sm:block"
        />
      ) : null}
    </>
  );

  if (isLink(rest)) {
    const { href, external, ...linkRest } = rest;
    return (
      <a
        href={href}
        className={classes}
        {...linkRest}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
      >
        {content}
      </a>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<NativeButtonProps, keyof CommonProps>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
