import type { ReactNode } from "react";

type ContainerProps = { children: ReactNode; className?: string };

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-site px-5 md:px-8 lg:px-10 ${className}`}>{children}</div>
  );
}
