# RedFlame Decisions Log & Implementation Plan

Running log of architectural decisions, source conflict resolutions, and `TODO` items.

## Decisions Log

| # | Decision | Reason | Source |
|---|---|---|---|
| 1 | Use Vite + React + TypeScript + `react-router-dom` + vanilla CSS (`src/styles/*`) matching CoolColors (`D:\Opslavvy\CoolColors`), adapting Next-specific PDF notes (`next/image` → `Img.tsx`, `next.config` redirects → `vercel.json`, Metadata API → `useDocumentMeta`). | PDF Section 2.1 requires mirroring CoolColors' exact stack and adapting Next-specific instructions if CoolColors is not Next.js. | `D:\Opslavvy\CoolColors\package.json`, PDF Section 2.1 |
| 2 | Live capture performed via headless Chrome (`playwright-core`) in scratch directory because `chrome_devtools` MCP `DevToolsActivePort` was unavailable. | PDF Section 0.7: never block; capture live visual truth at 1440/768/390. | Live `https://redflame.in` |
| 3 | Announcement bar background set to `#303030` with `#FFFFFF` text and 2 live messages (`WELCOME10`, `CART15`). | Live site (`live-capture.json` & `settings_data.json`) uses `#303030` instead of `#252525` (`--announce-1`). Live site wins per Section 1. | Live `https://redflame.in` |
| 4 | PDP BEST OFFERS uses `WELCOME-10` and `CART15` (and collection `296770764937` variant), skipping `WELCOME15`/`CART10`. | `custom_liquid_GC8F8r` is `disabled: true` in `templates/product.json` and live PDP renders `WELCOME-10` + `CART15`. | `templates/product.json` & live PDP |
| 5 | Download Gotham `.woff2` font files from RedFlame's Shopify CDN into `public/fonts/` with `@font-face` (`font-display: swap`), Book + Medium preloaded, Montserrat fallback. | PDF Section 4.2 & `assets/gh-style.css`. `TODO(legal)`: confirm House of Stori font web licence for new domain. | PDF Section 4.2, Appendix 4 |
| 6 | Skip `categories-list`, `multicolumn` (valentine), `announcement-bar` (Black Friday), `image_banner_BNT3ra` (Black Friday), `about`, `steps`, `collapsible-content`, `instagram-collage`. | All are `disabled: true` or placeholder text in theme JSONs. | PDF Section 0.4, Appendix 4 |
| 7 | Implement 65 legacy redirects + `/collections/regular/corduroy` → `/collections/red-flame-corduroy` as 301 permanent redirects in `vercel.json` (plus client-side `<Navigate>` fallback in `App.tsx` for local dev). | PDF Section 10.2 & Appendix 3. | PDF Section 10.2 |
| 8 | Implement `Catalog` adapter in `src/api.ts` with `mock` (24 real/plausible products using Appendix 1 handles + live-captured data) and `shopify` (Storefront GraphQL API), switched by `CATALOG_SOURCE` (`VITE_CATALOG_SOURCE`). | PDF Section 8. `TODO(integration)`: owner to supply `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` and `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN`. | PDF Section 8 |
| 9 | Use `swiper` (`swiper/react`) for `AnnouncementBar`, `HeroSlideshow`, and mobile PDP gallery. | PDF Section 3 & 5.1. | PDF Section 3 |
| 10 | Account / OTP login UI (`Simplify My Login` + `Flits` account layout) built behind an auth interface in `src/pages/Account.tsx`. | PDF Section 6.7. `TODO(integration)`: wire to Shopify Customer Account API / OTP provider. | PDF Section 6.7 |
| 11 | Removed `InstagramGrid` from `src/pages/Home.tsx` so New Arrival flows directly into `TrustStrip`. | Live `https://redflame.in` renders `#insta-feed` empty (no Instagram section visible); live site wins per Section 1. | Live `https://redflame.in` |

## Suggestions (Non-blocking Improvements Left Out for Fidelity)
- None yet (strictly emulating `redflame.in`).

## 8-Phase Implementation Plan (PDF Section 11)
1. **Phase 1 — Foundation**: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.env.example`, `vercel.json`, `public/fonts/*`, `public/icons/*`, `public/robots.txt`, `public/sitemap.xml`, `src/styles/tokens.css`, `src/styles/global.css`, `src/data.ts`, `src/api.ts`, `src/cart.tsx`, `src/wishlist.tsx`, `src/hooks.ts`, `src/components/Icon.tsx`, `src/components/Img.tsx`, `src/components/Button.tsx`, `src/components/ErrorBoundary.tsx`, `src/App.tsx` + route skeletons.
2. **Phase 2 — Chrome**: `AnnouncementBar.tsx`, `Header.tsx`, `MegaMenu.tsx`, `MobileMenu.tsx`, `SearchModal.tsx`, `Footer.tsx`, `TrustStrip.tsx`, `BackToTop.tsx`, `WhatsAppButton.tsx`, `src/styles/chrome.css`, `src/styles/footer.css`.
3. **Phase 3 — Home**: `Slideshow.tsx`, `ShopByCategory.tsx`, `NewArrivalTabs.tsx`, `InstagramGrid.tsx`, `ProductCard.tsx`, `Price.tsx`, `Badge.tsx`, `src/pages/Home.tsx`, `src/styles/home.css`.
4. **Phase 4 — Collection**: `ProductGrid.tsx`, `FilterBar.tsx`, `FilterDrawer.tsx`, `SortSelect.tsx`, `RefineChips.tsx`, `Breadcrumbs.tsx`, `Pagination.tsx`, `src/pages/Collection.tsx`, `src/styles/filter.css`.
5. **Phase 5 — Product**: `VariantPicker.tsx`, `ColourSiblings.tsx`, `SizeChartModal.tsx`, `OfferBox.tsx`, `TrustBadges.tsx`, `Accordion.tsx`, `ReviewsSection.tsx`, `ProductRecommendations.tsx`, `src/pages/Product.tsx`, `src/styles/pdp.css`.
6. **Phase 6 — Cart & Checkout**: `CartDrawer.tsx`, `RemoveConfirmModal.tsx`, `src/pages/Cart.tsx`, `src/styles/cart.css`, wishlist persistence, GA/FB event helpers (`src/analytics.ts`).
7. **Phase 7 — Content & Account**: `src/pages/Search.tsx`, `src/pages/Blog.tsx`, `src/pages/Article.tsx`, `src/pages/Page.tsx`, `src/pages/ContactPage.tsx`, `src/pages/HtmlSitemap.tsx`, `src/pages/CollectionsList.tsx`, `src/pages/Account.tsx`, `src/pages/NotFound.tsx`, `src/pages/GiftCard.tsx`, `src/styles/search.css`, `src/styles/account.css`.
8. **Phase 8 — Hardening**: Lighthouse mobile audit, a11y pass, image/SVG audit, 301 redirect verification, analytics consent/idle loader, `README.md`, `DECISIONS.md` cleanup, `FINAL_REPORT.md`.
