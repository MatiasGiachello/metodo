import { HONEYPOT_FIELD, toContactData, validateContact, type ContactResponse } from "@/lib/contact";

function json(body: ContactResponse, status = 200) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: "No pudimos leer los datos enviados." }, 400);
  }

  // Bots: si el campo trampa viene completo, respondemos ok y descartamos el envío.
  const honeypot = (payload as Record<string, unknown> | null)?.[HONEYPOT_FIELD];
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return json({ ok: true });
  }

  const data = toContactData(payload);
  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, error: "Revisá los campos marcados.", errors }, 422);
  }

  const endpoint = process.env.CONTACT_FORM_ENDPOINT;
  if (!endpoint) {
    return json(
      { ok: false, error: "El envío del formulario todavía no está configurado." },
      503,
    );
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `Pedido de propuesta: ${data.address.trim()}`,
        nombre: data.name.trim(),
        telefono: data.phone.trim(),
        email: data.email.trim(),
        direccion: data.address.trim(),
        unidades: data.units || "Sin indicar",
        rol: data.role || "Sin indicar",
        mensaje: data.message.trim() || "Sin mensaje",
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      return json({ ok: false, error: "No pudimos enviar el pedido. Probá de nuevo en un rato." }, 502);
    }
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: "No pudimos enviar el pedido. Probá de nuevo en un rato." }, 502);
  }
}
