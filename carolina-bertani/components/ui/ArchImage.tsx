import Image from "next/image";
import type { ReactNode } from "react";

type ArchImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Elementos superpuestos (por ejemplo, la card flotante del hero). */
  children?: ReactNode;
};

/**
 * Foto 4:5 con la parte superior en arco y, detrás, un arco blush-300
 * desplazado 16 px hacia abajo y a la izquierda.
 */
export function ArchImage({ src, alt, sizes, priority = false, className = "", children }: ArchImageProps) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 -translate-x-4 translate-y-4 rounded-arch bg-blush-300" />
      <div className="relative aspect-4/5 overflow-hidden rounded-arch border border-line bg-cream-200">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      {children}
    </div>
  );
}
