# ATELIER 961

Production-oriented editorial fashion catalog and ecommerce-ready Next.js application for a placeholder Beirut studio. It runs completely in mock mode: products, prices, inventory, delivery fees, business identity, policies, and contact details require client verification.

## Stack and commands

Next.js App Router, React, strict TypeScript, Tailwind CSS, GSAP/ScrollTrigger, React Hook Form, Zod, Vitest, and Testing Library. Install with `npm install`; develop with `npm run dev`; check with `npm run lint`, `npm run typecheck`, and `npm test`; build with `npm run build`; serve with `npm start`.

## Editing content

- Store identity, currencies, announcements, pickup, and contacts: `config/store.ts`
- Products, variants, collections, inventory, and campaign frames: `content/catalog.ts`
- Delivery regions and placeholder fees: `lib/shipping/estimate.ts`
- Campaign media: `public/images/`
- English translation seed: `content/locales/en.ts`

Products require a unique ID, slug, code, price/currency, media, category, collection, variants, inventory status, and SEO fields. Add product IDs to collections/categories. Never claim low stock unless a real inventory provider supports it.

## Architecture

`app/` contains explicit routes; `components/` owns UI; `config/` and `content/` own configurable data; `lib/repositories/` defines replaceable commerce boundaries; `lib/api/` normalizes REST access; `types/` owns internal models; `tests/` verifies core commerce behavior; `docs/` explains operations.

Mock mode needs no database. Provider adapters can target Shopify, WooCommerce, Medusa, Supabase/PostgreSQL, Firebase, REST, or GraphQL after normalizing provider payloads into internal types. Real checkout should be introduced behind repository/service interfaces, never directly in components.

Currencies are USD/LBP; the USD–LBP rate is explicitly mock/configurable and never described as current. WhatsApp uses `NEXT_PUBLIC_WHATSAPP_NUMBER`. Arabic and RTL can be enabled later using `lib/i18n/config.ts`; locale-prefixed route groups should be added explicitly, never with a root catch-all.

## Routing

This project uses only the App Router and explicit pages. Root `app/[[...slug]]/page.tsx` and `app/[...slug]/page.tsx` are prohibited because they can shadow explicit routes, obscure 404 behavior, and conflict with future locale routing. See `docs/ROUTING.md`.

## Deployment

Copy `.env.example` values into the hosting platform, keep secrets server-only, run the full checks, and deploy with Vercel (`vercel --prod`) or any Node host supporting Next.js (`npm ci && npm run build && npm start`). Replace placeholder media/content and obtain Lebanese legal review first.
