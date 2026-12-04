import { Phone } from "lucide-react";
import { ctas } from "@/content/site";
import { telHref, whatsappHref } from "@/lib/links";
import { Button } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * CTA principal + WhatsApp. Si no hay número de WhatsApp configurado,
 * el secundario pasa a ser un llamado telefónico.
 */
export function PrimaryCtas({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <Button href="#contacto" arrow className="w-full sm:w-auto sm:whitespace-nowrap">
        {ctas.primary}
      </Button>
      {whatsappHref ? (
        <Button
          href={whatsappHref}
          external
          variant="secondary"
          className="w-full sm:w-auto sm:whitespace-nowrap"
          icon={<WhatsAppIcon className="size-5 text-whatsapp" />}
        >
          {ctas.whatsapp}
        </Button>
      ) : (
        <Button
          href={telHref}
          variant="secondary"
          className="w-full sm:w-auto sm:whitespace-nowrap"
          icon={<Phone aria-hidden="true" size={18} strokeWidth={1.75} className="text-rose-600" />}
        >
          {ctas.phoneFallback}
        </Button>
      )}
    </div>
  );
}
