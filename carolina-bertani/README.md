# Administración Carolina Bertani — web institucional

Landing de captación para la administración de consorcios de Carolina Bertani (Flores, CABA).
Next.js (App Router) + React + TypeScript + Tailwind CSS v4. Única dependencia extra: `lucide-react`.

## Cómo correrlo

```bash
npm install
cp .env.example .env.local   # y completá los valores
npm run dev                  # http://localhost:3000
```

Antes de publicar:

```bash
npm run lint
npm run build && npm start
```

## Dónde completar los datos

- **`content/site.ts`**: todos los datos y textos del negocio (nombre, teléfono, dirección, servicios,
  pasos, FAQ, testimonios). Ningún componente tiene datos escritos a mano.
- **`.env.local`** (ver `.env.example`):
  - `NEXT_PUBLIC_WHATSAPP_NUMBER`: si queda vacío, no se muestra el botón flotante ni el ícono del header,
    y el botón secundario del hero pasa a ser "Llamanos al 11 6749-6413".
  - `NEXT_PUBLIC_WHATSAPP_MESSAGE`: mensaje inicial del chat.
  - `NEXT_PUBLIC_PORTAL_URL`: link "Portal de propietarios" (oculto si está vacío).
  - `NEXT_PUBLIC_SITE_URL`: dominio final, para metadata, sitemap y JSON-LD.
  - `CONTACT_FORM_ENDPOINT`: endpoint que recibe el formulario (Formspree, webhook…). Si está vacío,
    el formulario muestra el fallback con links a WhatsApp y mail.
  - Las variables `NEXT_PUBLIC_*` se leen al compilar: después de cambiarlas, volvé a correr `npm run build`.
- **Fotos**: las de `public/images/` son de stock, de Unsplash, con licencia libre para uso comercial y
  sin obligación de atribución. Se cambian en `images` dentro de `content/site.ts`:
  - `hero-edificio.jpg`: unsplash.com/photos/11496d93a7c7 (id `1574362848149-11496d93a7c7`)
  - `nosotros-entrada.jpg`: id `1504615755583-2916b52192a3`
  - `como-trabajamos-mesa.jpg`: id `1519643381401-22c77e60520e`
- **Testimonios**: son de ejemplo (`// PLACEHOLDER` en `content/site.ts`). Reemplazalos por opiniones reales
  con autorización por escrito.

## Buscar lo pendiente

Todo lo que falta confirmar se ve en pantalla como `[COMPLETAR: …]`. Para listarlo:

```bash
grep -rn "\[COMPLETAR" content app components .env.example
```

El JSON-LD (`app/layout.tsx`) omite automáticamente los campos que todavía estén en `[COMPLETAR`.
