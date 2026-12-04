import { contact } from "@/content/site";

export const contactFields = [
  "name",
  "phone",
  "email",
  "address",
  "units",
  "role",
  "message",
] as const;

export type ContactField = (typeof contactFields)[number];
export type ContactData = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** Nombre del campo trampa para bots. Los humanos no lo ven ni lo completan. */
export const HONEYPOT_FIELD = "website";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validación compartida entre el navegador y el servidor. */
export function validateContact(data: ContactData): ContactErrors {
  const errors: ContactErrors = {};
  const name = data.name.trim();
  const phone = data.phone.trim();
  const email = data.email.trim();
  const address = data.address.trim();

  if (name.length < 3) errors.name = "Ingresá tu nombre y apellido.";
  if (phone.replace(/\D/g, "").length < 8)
    errors.phone = "Ingresá un teléfono o WhatsApp válido, con código de área.";
  if (!EMAIL_RE.test(email)) errors.email = "Ingresá un email válido, por ejemplo nombre@mail.com.";
  if (address.length < 5) errors.address = "Ingresá la dirección del edificio.";
  if (data.units && !(contact.unitsOptions as readonly string[]).includes(data.units))
    errors.units = "Elegí una opción de la lista.";
  if (data.role && !(contact.roleOptions as readonly string[]).includes(data.role))
    errors.role = "Elegí una opción de la lista.";
  if (data.message.length > 2000) errors.message = "El mensaje puede tener hasta 2000 caracteres.";
  return errors;
}

/** Lee un objeto cualquiera y lo normaliza a ContactData (strings recortados). */
export function toContactData(input: unknown): ContactData {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const result = {} as ContactData;
  for (const field of contactFields) {
    const value = source[field];
    result[field] = typeof value === "string" ? value.slice(0, 4000) : "";
  }
  return result;
}

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: string; errors?: ContactErrors };
