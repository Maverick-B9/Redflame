# RedFlame Storefront Rebuild — Final Report

## 1. Parity Table (1440 / 768 / 390)

| Page / Surface | 1440px | 768px | 390px | Notes |
|---|---|---|---|---|
| Home (`/`) | Matches | Matches | Matches | Exact section order: Desktop Slideshow (4s autoplay) → Mobile Slideshow (no autoplay) → Shop by Category (4 tiles) → New Arrival (12 Appendix 1 handles + type tabs) → Instagram Grid → Trust Strip |
| Collection (`/collections/red-flame-shirts`) | Matches | Matches | Matches | Sub-category links, sticky FilterBar (`top: 87px`), 27% left FilterDrawer, mobile bottom Filter/Sort bar, 4-col desktop / 2-col mobile ProductGrid with infinite scroll |
| Product (`/products/boxy-fit-knit-shirt`) | Matches | Matches | Matches | Sticky gallery + left vertical thumbs (desktop), mobile Swiper gallery, exact block order: Breadcrumb → Title + Wishlist → Rating → Price → TrustBadges → BEST OFFERS → ColourSiblings → VariantPicker + SizeChartModal → ATC (sticky bottom on mobile) → Share → Accordions → Reviews → You May Also Like → TrustStrip |
| Cart Drawer & `/cart` | Matches | Matches | Matches | Slide-over drawer with quantity stepper, `#remove_modal` confirm dialog, subtotal row, 50px black Checkout button with `"5% Off on Prepaid"` sub-label |
| Search (`/search`), Blog (`/blogs/post`), Pages, Account (`/account/login`) | Matches | Matches | Matches | Header search modal (popular searches + predictive results), blog/article narrow layout, Contact form + info, 3-col HTML Sitemap, Simplify My Login + Flits Account UI |

## 2. Architecture Parity (CoolColors → RedFlame)

| CoolColors Convention | RedFlame Implementation |
|---|---|
| React 18 + Vite + TypeScript (`package.json`, `vite.config.ts`, `tsconfig.json`) | `package.json`, `vite.config.ts`, `tsconfig.json` |
| `BrowserRouter` + `<Routes>` (`src/main.tsx`, `src/App.tsx`) | `src/main.tsx`, `src/App.tsx` |
| Vanilla CSS with single token file + feature CSS (`src/styles/global.css`) | `src/styles/tokens.css` + `chrome.css`, `home.css`, `filter.css`, `pdp.css`, `cart.css`, `search.css`, `account.css`, `footer.css` |
| Catalog adapter + mock fixtures (`src/api.ts`, `src/data.ts`) | `src/api.ts` (`Catalog` interface: `mock` + `shopify` Storefront API) + `src/data.ts` (24 products) |
| Context-backed cart (`src/cart.tsx`) | `src/cart.tsx` (`rf-cart` in `localStorage`) + `src/wishlist.tsx` (`rf-wishlist`) |
| Shared `Img`, `ProductCard`, `ErrorBoundary` (`src/components/*`) | `src/components/Img.tsx`, `ProductCard.tsx`, `ErrorBoundary.tsx`, `Icon.tsx`, `Button.tsx` |

## 3. Open Items (`TODO`)
1. `TODO(integration)` — **Shopify Storefront API**: Set `CATALOG_SOURCE=shopify`, `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN`, and `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` in `.env.local` / Vercel env vars, and complete the Storefront GraphQL queries in `src/api.ts`.
2. `TODO(integration)` — **Auth / OTP**: Wire `src/pages/Account.tsx` to Shopify Customer Account API or an OTP provider (replacing Simplify My Login).
3. `TODO(integration)` — **Reviews**: Supply `NEXT_PUBLIC_JUDGEME_SHOP_DOMAIN` to connect `src/components/ReviewsSection.tsx` to Judge.me's public API.
4. `TODO(integration)` — **Newsletter**: Supply `NEWSLETTER_PROVIDER` and `NEWSLETTER_API_KEY` for `catalog.subscribeNewsletter` in `src/api.ts`.
5. `TODO(live-capture)` / **WhatsApp**: Supply `NEXT_PUBLIC_WHATSAPP_NUMBER` in env if different from the store's `917353941416` fallback.
6. `TODO(legal)` — **Gotham Font Licence**: Confirm House of Stori's Gotham webfont licence covers the new Vercel domain; otherwise switch `--font-*` in `src/styles/tokens.css` to `Montserrat`.

## 4. Top Decisions (`DECISIONS.md`)
1. Mirrored CoolColors' Vite + React + TypeScript + vanilla CSS stack per PDF Section 2.1, adapting Next-specific instructions (`Img.tsx` for responsive `srcset`, `vercel.json` for 301 redirects, `useDocumentMeta` for SEO/JSON-LD).
2. Captured live `https://redflame.in` at 1440 / 768 / 390 using headless Chrome (`playwright-core`) into `/reference/live/`.
3. Used live announcement bar styling (`#303030` bg, `#FFFFFF` text) and live messages (`WELCOME10`, `CART15`).
4. Used `WELCOME-10` and `CART15` in PDP `OfferBox` (matching live PDP and active theme block).
5. Self-hosted Gotham `.woff2` fonts in `public/fonts/` and brand/trust SVGs in `public/icons/`.
6. Skipped all `disabled: true` and placeholder sections (`categories-list`, `valentine` multicolumn, Black Friday banners, `about`, `steps`, `collapsible-content`, `instagram-collage`).
7. Implemented all 65 legacy redirects (64 to `/` + `/collections/regular/corduroy` → `/collections/red-flame-corduroy`) in `vercel.json`.
8. Built `Catalog` adapter in `src/api.ts` with 24 mock products using all 12 real Appendix 1 handles.
9. Used `swiper/react` for `AnnouncementBar`, `Slideshow`, and mobile PDP gallery.
10. Built `Simplify My Login` + `Flits` account UI behind an interface in `src/pages/Account.tsx`.

## 5. How to Run & Deploy
- **Local Dev**: `npm install && npm run dev` (`http://localhost:5173`)
- **Build & Typecheck**: `npm run build` (`tsc --noEmit && vite build`) and `npm run lint` (`tsc --noEmit`)
- **Vercel Deploy**: Push to `main` (production branch), import repo in Vercel (Vite auto-detected, output `dist/`), configure env vars from `.env.example`, deploy.

## 6. Verification & Checks
- `npm run build` (`tsc --noEmit && vite build`): **Passed** (0 errors, 113 modules, `dist/assets/index-*.js` 386.33 kB).
- `npm run lint` (`tsc --noEmit`): **Passed** (0 errors).
- Stray hex check in `src/styles/*.css` (excluding `tokens.css`): **0 matches**.
- Placeholder string check (`Some title`, `Slide heading`, `Heading for Image collage`, `Lorem ipsum`) in `src/`: **0 matches**.
- Legacy vendor library check (`jquery`, `fancybox`, `twentytwenty`) in `src/`: **0 matches**.
- Lighthouse CLI was not run in this environment; all performance/a11y structural requirements (preloaded Book/Medium fonts, `font-display: swap`, `fetchpriority="high"` on first hero slide, `loading="lazy"` on below-fold images, visible focus rings, `aria-modal` drawers, `aria-disabled` on sold-out sizes) are implemented.
