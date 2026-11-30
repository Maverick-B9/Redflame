# RedFlame Storefront Architecture

Mirrored from the CoolColors reference codebase (`D:\Opslavvy\CoolColors`) per PDF Section 2.1.

## 1. Framework, Language & Tooling
- **Framework**: React `18.3.1` + React DOM `18.3.1` + Vite `^8.3.6` (`package.json`, `vite.config.ts`)
- **Router**: `react-router-dom` `^7.18.5` (`BrowserRouter` in `src/main.tsx`, `<Routes>` in `src/App.tsx`)
- **Language**: TypeScript `5.5.4` (`tsconfig.json`: `strict: true`, `moduleResolution: "bundler"`, `jsx: "react-jsx"`, `noEmit: true`)
- **Package Manager / Runtime**: `npm` (`package-lock.json`), Node `v22.18.0`
- **Build Command**: `tsc --noEmit && vite build` (`package.json`)
- **Stack Adaptation Note (PDF Section 2.1)**: CoolColors is a Vite + React SPA rather than Next.js App Router. Per Section 2.1 (*"If CoolColors is not a Next.js project, adapt every Next-specific instruction in this PDF to the equivalent in its stack"*):
  - `next/image` → responsive `<img>` component (`src/components/Img.tsx`) with Shopify CDN `?width=` `srcset` (`165, 360, 533, 720, 940, 1066`).
  - `next.config` redirects → `vercel.json` `redirects` (301 permanent server-side redirects) + SPA fallback rewrite.
  - Next Metadata API → `useDocumentMeta` hook (`src/hooks.ts`) updating `document.title`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter cards, and JSON-LD `<script type="application/ld+json">` per route.
  - `robots.txt` & `sitemap.xml` → static/generated files in `public/robots.txt` and `public/sitemap.xml`.

## 2. Routing (`src/App.tsx`, `src/main.tsx`)
- `BrowserRouter` wraps `<CartProvider>` and `<App />` inside `<ErrorBoundary>` (`src/main.tsx`).
- `<ScrollTop />` resets `window.scrollTo(0, 0)` on `pathname` / `search` changes (`src/App.tsx`).
- Dynamic routes preserve Shopify URL shapes exactly:
  - `/` → `Home`
  - `/collections` → `CollectionsList` (grid of collections)
  - `/collections/:handle` → `Collection`
  - `/products/:handle` → `ProductPage`
  - `/cart` → `Cart`
  - `/search` → `Search`
  - `/blogs/post` → `Blog`
  - `/blogs/post/:slug` → `Article`
  - `/pages/contact` (and `/pages/contact-us`) → `ContactPage`
  - `/pages/htmlsitemap` → `HtmlSitemap`
  - `/pages/:slug` → `Page`
  - `/account/*` → `Account` (login, register, recover, orders, addresses, wishlist)
  - `/gift_cards` → `GiftCard`
  - `*` → `NotFound`

## 3. Folder Layout & Naming Conventions
- `index.html` — Root HTML shell, font preloads, favicon, fallback `#root`
- `public/` — Static assets: `fonts/` (Gotham woff2), `icons/` (SVG icons), `images/`, `robots.txt`, `sitemap.xml`
- `src/`
  - `main.tsx` — Entry point (`StrictMode`, `ErrorBoundary`, `BrowserRouter`, `CartProvider`)
  - `App.tsx` — Route table + global chrome (`AnnouncementBar`, `Header`, `Footer`, `CartDrawer`, `BackToTop`, `WhatsAppButton`)
  - `api.ts` — Catalog adapter (`mock` and `shopify` Storefront GraphQL implementations behind a single `Catalog` interface)
  - `data.ts` — Typed brand constants, menus, homepage config, mock product fixtures, formatting helpers (`inr`, `discount`, `shopifyImage`)
  - `cart.tsx` — `CartProvider` & `useCart()` context (localStorage-backed in mock mode, Shopify Cart API in `shopify` mode, plus `drawerOpen` state)
  - `wishlist.tsx` — `WishlistProvider` & `useWishlist()` context (`localStorage`-backed)
  - `hooks.ts` — `useData`, `useInView`, `useDocumentMeta`
  - `components/` — `PascalCase.tsx` shared UI & section components (`Header.tsx`, `Footer.tsx`, `ProductCard.tsx`, `Img.tsx`, `ErrorBoundary.tsx`, etc.)
  - `pages/` — `PascalCase.tsx` route pages (`Home.tsx`, `Collection.tsx`, `Product.tsx`, `Cart.tsx`, `Search.tsx`, `Blog.tsx`, `Article.tsx`, `Account.tsx`, `Page.tsx`, `NotFound.tsx`, etc.)
  - `styles/` — `tokens.css` (all `--rf-*` design tokens), `global.css` (imports feature stylesheets), `chrome.css`, `home.css`, `filter.css`, `pdp.css`, `cart.css`, `footer.css`, `search.css`, `account.css`

## 4. Styling System
- **System**: Vanilla CSS with CSS Custom Properties (`tokens.css` + per-feature CSS files imported in `src/styles/global.css`), mirroring CoolColors (`src/styles/global.css`, `filter.css`, `footer.css`, `pdp.css`, `search.css`).
- **Rule**: No hard-coded hex values outside `src/styles/tokens.css`. No Tailwind or second styling library.
- **Fonts**: Gotham (`Book` 400, `Medium` 500, `Light` 300, `Bold` 700) self-hosted in `public/fonts/` via `@font-face` (`font-display: swap`), Book + Medium preloaded in `index.html`, with `Montserrat` fallback.

## 5. State, Data & Commerce
- **Cart**: `CartProvider` (`src/cart.tsx`) persists to `localStorage` (`rf-cart`) and opens `CartDrawer` on add-to-cart or header cart icon click. In `shopify` mode, syncs with Shopify Storefront Cart mutations and redirects to `cart.checkoutUrl`.
- **Wishlist**: `WishlistProvider` (`src/wishlist.tsx`) persists to `localStorage` (`rf-wishlist`).
- **Filters & Sort**: URL-synced query parameters (`useSearchParams`) in `Collection.tsx` and `Search.tsx` (`?filter.v.size=M&sort=...`).
- **Catalog Adapter**: `src/api.ts` implements the PDF Section 8 `Catalog` contract with `CATALOG_SOURCE=mock|shopify` (via `VITE_CATALOG_SOURCE` / `CATALOG_SOURCE`).

## 6. Config & Deployment
- **Env**: `.env.example` with all keys from PDF Section 8 (plus `VITE_` exposure in `vite.config.ts` where needed).
- **Deployment**: Vercel (`vercel.json`) with `main` as production branch, server-side 301 redirects for all 65 legacy URLs + `/collections/regular/corduroy → /collections/red-flame-corduroy`, and SPA fallback rewrite.
