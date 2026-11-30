# RedFlame Storefront

Headless React + Vite + TypeScript storefront for **Red Flame** (`https://redflame.in`), mirroring the CoolColors architecture.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts
- `npm run dev` — Start local Vite dev server (`http://localhost:5173`)
- `npm run build` — Type-check (`tsc --noEmit`) and build production bundle (`dist/`)
- `npm run lint` — Run TypeScript type-check (`tsc --noEmit`)
- `npm run preview` — Preview production build locally

## Environment Variables
Copy `.env.example` to `.env.local` and configure:
- `CATALOG_SOURCE` — `mock` (default, local fixtures) or `shopify` (Storefront GraphQL API)
- `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` — Your `.myshopify.com` domain
- `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` — Shopify Storefront API public access token
- `NEXT_PUBLIC_GOKWIK_ENABLED` — `true` / `false` for Prepaid sub-label on Checkout button
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp number for floating chat bubble

## Deployment (Vercel)
- **Production branch**: `main`
- **Build command**: `npm run build`
- **Output directory**: `dist`
- `vercel.json` handles the 65 legacy permanent 301 redirects and SPA fallback rewrites.
