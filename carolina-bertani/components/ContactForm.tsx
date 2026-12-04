"use client";

import { useRef, useState, type FormEvent } from "react";
import { CircleCheck, LoaderCircle, Mail } from "lucide-react";
import { contact, ctas } from "@/content/site";
import {
  HONEYPOT_FIELD,
  contactFields,
  validateContact,
  type ContactData,
  type ContactErrors,
  type ContactField,
  type ContactResponse,
} from "@/lib/contact";
import { mailtoHref, telHref, whatsappHref } from "@/lib/links";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

type Status = "idle" | "submitting" | "success" | "error";

type FieldConfig = {
  name: ContactField;
  label: string;
  required?: boolean;
  autoComplete?: string;
  type?: "text" | "tel" | "email";
  inputMode?: "text" | "tel" | "email";
  options?: readonly string[];
  multiline?: boolean;
  /** Ocupa las dos columnas en desktop. */
  wide?: boolean;
};

const fields: FieldConfig[] = [
  { name: "name", label: "Nombre y apellido", required: true, autoComplete: "name" },
  {
    name: "phone",
    label: "Teléfono o WhatsApp",
    required: true,
    autoComplete: "tel",
    type: "tel",
    inputMode: "tel",
  },
  { name: "email", label: "Email", required: true, autoComplete: "email", type: "email", inputMode: "email" },
  { name: "address", label: "Dirección del edificio", required: true, autoComplete: "street-address" },
  { name: "units", label: "Cantidad aproximada de unidades", options: contact.unitsOptions },
  { name: "role", label: "Tu rol", options: contact.roleOptions },
  { name: "message", label: "Mensaje (opcional)", multiline: true, wide: true },
];

const controlBase =
  "w-full rounded-input border bg-cream-50 px-4 text-base text-cocoa-900 transition-[border-color,box-shadow] duration-200 ease-out placeholder:text-cocoa-600 focus:border-rose-600 focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-rose-600";

function readForm(form: HTMLFormElement): ContactData {
  const formData = new FormData(form);
  const data = {} as ContactData;
  for (const field of contactFields) {
    const value = formData.get(field);
    data[field] = typeof value === "string" ? value : "";
  }
  return data;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const revalidate = () => {
    if (!submitted || !formRef.current) return;
    setErrors(validateContact(readForm(formRef.current)));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = readForm(form);
    const clientErrors = validateContact(data);
    setSubmitted(true);
    setErrors(clientErrors);

    const firstInvalid = contactFields.find((field) => clientErrors[field]);
    if (firstInvalid) {
      setAnnouncement("Revisá los campos marcados para poder enviar el pedido.");
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setAnnouncement("Enviando el pedido de propuesta…");
    try {
      const honeypot = new FormData(form).get(HONEYPOT_FIELD);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, [HONEYPOT_FIELD]: honeypot ?? "" }),
      });
      const result = (await response.json().catch(() => null)) as ContactResponse | null;

      if (response.ok && result?.ok) {
        setStatus("success");
        setAnnouncement(contact.successTitle);
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (result && !result.ok && result.errors && Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
        setStatus("idle");
        setAnnouncement("Revisá los campos marcados para poder enviar el pedido.");
        return;
      }
      setStatus("error");
      setAnnouncement(contact.errorTitle);
    } catch {
      setStatus("error");
      setAnnouncement(contact.errorTitle);
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        id="formulario-contacto"
        className="flex flex-col items-start gap-4 py-6 focus:outline-none"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-blush-100 text-rose-600">
          <CircleCheck aria-hidden="true" size={28} strokeWidth={1.75} />
        </span>
        <h3 className="text-h3">{contact.successTitle}</h3>
        <p className="text-body max-w-prose text-cocoa-600">{contact.successText}</p>
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form
      ref={formRef}
      id="formulario-contacto"
      noValidate
      onSubmit={handleSubmit}
      aria-describedby="formulario-nota"
      className="flex flex-col gap-6"
    >
      <p className="text-body-secondary">
        Los campos con <span aria-hidden="true">*</span>
        <span className="sr-only">asterisco</span> son obligatorios.
      </p>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map((field) => {
          const id = `contacto-${field.name}`;
          const errorId = `${id}-error`;
          const error = errors[field.name];
          const border = error ? "border-rose-600" : "border-line";
          const describedBy = error ? errorId : undefined;

          return (
            <div key={field.name} className={`flex flex-col justify-end gap-2 ${field.wide ? "md:col-span-2" : ""}`}>
              <label htmlFor={id} className="text-[0.9375rem] font-semibold text-cocoa-900">
                {field.label}
                {field.required ? (
                  <span aria-hidden="true" className="text-rose-600">
                    {" "}
                    *
                  </span>
                ) : null}
              </label>

              {field.options ? (
                <select
                  id={id}
                  name={field.name}
                  defaultValue=""
                  aria-invalid={error ? true : undefined}
                  aria-describedby={describedBy}
                  onChange={revalidate}
                  className={`${controlBase} ${border} h-13 appearance-none bg-[url('/images/chevron.svg')] bg-size-[20px] bg-position-[right_1rem_center] bg-no-repeat pr-11`}
                >
                  <option value="">Elegí una opción</option>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : field.multiline ? (
                <textarea
                  id={id}
                  name={field.name}
                  rows={4}
                  maxLength={2000}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={describedBy}
                  onChange={revalidate}
                  className={`${controlBase} ${border} min-h-32 resize-y py-3`}
                />
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type ?? "text"}
                  inputMode={field.inputMode}
                  autoComplete={field.autoComplete}
                  required={field.required}
                  aria-required={field.required}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={describedBy}
                  onBlur={revalidate}
                  onChange={revalidate}
                  className={`${controlBase} ${border} h-13`}
                />
              )}

              {error ? (
                <p id={errorId} className="text-sm font-medium text-rose-600">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}

        {/* Campo trampa para bots: invisible para personas y lectores de pantalla. */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor={`contacto-${HONEYPOT_FIELD}`}>No completar este campo</label>
          <input
            id={`contacto-${HONEYPOT_FIELD}`}
            name={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button
          type="submit"
          fullWidth
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          icon={
            isSubmitting ? (
              <LoaderCircle aria-hidden="true" size={20} strokeWidth={2} className="animate-spin" />
            ) : undefined
          }
        >
          {isSubmitting ? contact.submitting : contact.submit}
        </Button>
        <p id="formulario-nota" className="text-center text-[0.8125rem] leading-snug text-cocoa-600">
          {contact.note}
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      {status === "error" ? (
        <div role="alert" className="flex flex-col gap-4 rounded-input border border-line bg-blush-100 p-5">
          <div className="flex flex-col gap-1">
            <p className="font-semibold text-cocoa-900">{contact.errorTitle}</p>
            <p className="text-body-secondary">{contact.errorText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {whatsappHref ? (
              <Button
                href={whatsappHref}
                external
                variant="secondary"
                size="sm"
                icon={<WhatsAppIcon className="size-5 text-whatsapp" />}
              >
                {ctas.whatsapp}
              </Button>
            ) : (
              <Button href={telHref} variant="secondary" size="sm">
                {ctas.phoneFallback}
              </Button>
            )}
            <Button
              href={mailtoHref}
              variant="secondary"
              size="sm"
              icon={<Mail aria-hidden="true" size={18} strokeWidth={1.75} className="text-rose-600" />}
            >
              Escribinos por mail
            </Button>
          </div>
        </div>
      ) : null}
    </form>
  );
}
