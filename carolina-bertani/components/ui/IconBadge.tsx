import type { LucideIcon } from "lucide-react";

type IconBadgeProps = { icon: LucideIcon; className?: string };

export function IconBadge({ icon: Icon, className = "" }: IconBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-blush-100 text-rose-600 ${className}`}
    >
      <Icon size={24} strokeWidth={1.75} />
    </span>
  );
}
