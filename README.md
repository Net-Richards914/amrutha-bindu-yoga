# Amrutha Bindu Yoga Centre

A frontend-only React + Vite + Tailwind CSS website for **Amrutha Bindu Yoga Centre** in Mysore, Karnataka — featuring traditional yoga programmes, pranayama, meditation, and holistic acupressure therapy.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM v7
- **Icons:** Lucide React

## Updating Business Content

All editable business details, programmes, services, FAQs, and gallery items are separated from UI components in `src/data/`:

- `src/data/business.ts` — Contact number, WhatsApp number (`whatsappNumber` digits for `wa.me` links), email, address, business hours, Google Maps query, and genuine testimonials.
- `src/data/programmes.ts` — Yoga programmes, descriptions, durations, and formats.
- `src/data/acupressure.ts` — Acupressure categories and session flow.
- `src/data/services.ts` — Service directory items, durations, and fee placeholders.
- `src/data/faqs.ts` — Frequently asked questions.
- `src/data/gallery.ts` — Gallery image metadata (images live in `public/images/`).

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## Deployment (Cloudflare Pages)

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **SPA fallback:** `public/_redirects` routes all paths to `/index.html` with status `200`.
