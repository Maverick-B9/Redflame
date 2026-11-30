# RedFlame Section & Asset Map

Generated from `theme_export__redflame-in-filter-2026__30NOV2026-1139am.zip` and live capture of `https://redflame.in` (`/reference/live/`).

## 1. Live Capture Summary (`/reference/live/`)
- **Screenshots captured**:
  - Desktop `1440px`: `home-1440-top.png`, `home-1440-mid.png`, `home-1440-footer.png`, `search-1440.png`, `collection-1440.png`, `product-1440.png`, `cart-drawer-1440.png`, `login-1440.png`
  - Tablet `768px`: `home-768-top.png`, `collection-768.png`
  - Mobile `390px`: `home-390-top.png`, `home-390-footer.png`, `mobile-menu-390.png`, `collection-390.png`, `product-390.png`
- **Live DOM data**: `live-capture.json`
- **Announcement Bar**: `#303030` background, `#FFFFFF` text, 2 rotating messages:
  1. `Use Code WELCOME10 and Get Flat 10% Off on First Purchase`
  2. `Use code CART15 and Get flat 15% off on orders above ₹1999`
- **Main Menu (`redflame-menu`)**:
  - `New Arrivals` (`/collections/red-flame-new-arrivals`)
  - `Trending` (`/collections/trending`)
  - `Shop by Category` (`/collections/red-flame-shirts` mega-menu: `Shirts`, `Polos`, `T-Shirts`, `Kurtas`, `Overshirts & Jackets`, `Trousers`, `Shorts`, `Co-ords`, `Sweatshirts`, `Jeans`)
  - `Sale` (`/collections/sale`)
  - `Need Help?` (`Return Exchange Request` → `https://redflame.in/apps/return_prime`, `Call us - 080 22044222 ( Monday to Saturday 10:30am to 5:30pm)`)
- **Footer Menus**:
  - `Terms & Policies` (`terms-policie`): Privacy Policy (`/pages/privacy-policy`), Terms of Service (`/pages/terms-of-service`), Request Return/Exchange (`https://redflame.in/apps/return_prime`), Return Policy (`/pages/returns-policy`), Blogs (`/blogs/post`)
  - `Company Info` (`company-info`): Shipping Info (`/pages/shipping-info`), Payment Policy (`/pages/payment-policy`), Contact Us (`/pages/contact-us`), Sitemap (`/pages/htmlsitemap`)
  - `Brands by House of Stori` (`our-brands`): Red Flame (`/`)
- **Collection Sub-categories (`.catg-tile` on `/collections/red-flame-shirts`)**: All, Printed, Checked, Striped, Resort, Linen, Denim, Short Sleeve, Overshirts.
- **PDP BEST OFFERS**: `WELCOME-10` ("Flat 10% off on your First Purchase. *TnC Apply.") and `CART15` ("Get flat 15% off on orders above ₹1999").

## 2. Shopify Section / Snippet → React Component Map

| Shopify Section / Snippet | React Component | Page(s) | Status |
|---|---|---|---|
| `layout/theme.liquid` | `App.tsx` + `useDocumentMeta` | All | **BUILD** |
| `hura-announcement-bar.liquid` | `src/components/AnnouncementBar.tsx` | All | **BUILD** |
| `announcement-bar.liquid` | — | Header | **SKIP** (`disabled: true`) |
| `header.liquid` + `header-group.json` | `src/components/Header.tsx` | All | **BUILD** |
| `mega-menu*.liquid` | `src/components/MegaMenu.tsx` | Header | **BUILD** |
| `offcanvas-menu.liquid`, `submenu.liquid` | `src/components/MobileMenu.tsx` | Header (≤767px) | **BUILD** |
| `predictive-search.liquid` | `src/components/SearchModal.tsx` | Header | **BUILD** |
| `cart-icon-bubble.liquid` | `Header.tsx` (cart icon + badge) | Header | **BUILD** |
| `footer.liquid` + `footer-group.json` | `src/components/Footer.tsx` | All | **BUILD** |
| `slideshow.liquid` (`home-desktop-slider`, `home-mobile-slider`) | `src/components/Slideshow.tsx` | Home | **BUILD** |
| `categories-list.liquid` | — | Home | **SKIP** (`disabled: true`) |
| `custom-liquid` + `multiple-image-collection.liquid` | `src/components/ShopByCategory.tsx` | Home | **BUILD** |
| `popular-products.liquid` (`home-pr-tabs`) | `src/components/NewArrivalTabs.tsx` | Home | **BUILD** |
| `multicolumn.liquid` (`home-two-tiles`) | — | Home | **SKIP** (`disabled: true`, seasonal) |
| `custom-liquid` (`#insta-feed`) | `src/components/InstagramGrid.tsx` | Home | **BUILD** |
| `custom-liquid` (`.footer-top-icon`) | `src/components/TrustStrip.tsx` | Home, PDP | **BUILD** |
| `main-collection-banner.liquid` | `src/pages/Collection.tsx` | Collection | **BUILD** (optional banner, skip stale Black Friday) |
| `main-usf-collection` / `main-collection-product-grid` | `src/pages/Collection.tsx` + `src/components/ProductGrid.tsx` | Collection | **REPLACE** (native React over Catalog adapter) |
| `facets.liquid`, `filter-ui.liquid` | `src/components/FilterBar.tsx`, `FilterDrawer.tsx`, `SortSelect.tsx`, `RefineChips.tsx` | Collection, Search | **REPLACE** (USF look over Storefront filters) |
| `product-card.liquid` | `src/components/ProductCard.tsx` | Home, Collection, Search, MegaMenu, Recs | **BUILD** |
| `price.liquid` | `src/components/Price.tsx` | ProductCard, PDP, CartDrawer | **BUILD** |
| `breadcrumbs.liquid` | `src/components/Breadcrumbs.tsx` | Collection, Product | **BUILD** |
| `pagination.liquid` | `src/components/Pagination.tsx` | Collection (no-JS/a11y fallback) | **BUILD** |
| `main-product.liquid` | `src/pages/Product.tsx` | Product | **BUILD** |
| `product-variant-picker.liquid`, `product-variant-options.liquid` | `src/components/VariantPicker.tsx`, `ColourSiblings.tsx` | Product | **BUILD** |
| `kiwiSizing` app block | `src/components/SizeChartModal.tsx` | Product | **REPLACE** |
| `conversion_bear_trust_badges` | `src/components/TrustBadges.tsx` | Product | **REPLACE** |
| `custom_liquid_d34Gc3` (BEST OFFERS) | `src/components/OfferBox.tsx` | Product | **BUILD** |
| `custom_liquid_GC8F8r` (WELCOME15/CART10) | — | Product | **SKIP** (`disabled: true`) |
| `judge_me_reviews` | `src/components/ReviewsSection.tsx` | Product | **REPLACE** |
| `product-recommendations.liquid` | `src/components/ProductRecommendations.tsx` | Product | **BUILD** |
| `about.liquid`, `steps.liquid`, `collapsible-content.liquid`, `instagram-collage.liquid` | — | Collection, Product | **SKIP** (`disabled: true` / placeholder text) |
| `cart-drawer.liquid` | `src/components/CartDrawer.tsx` | Global | **BUILD** |
| `main-cart-items.liquid`, `main-cart-footer.liquid` | `src/pages/Cart.tsx` | Cart | **BUILD** |
| `main-search-no-usf` / `main-usf-search` | `src/pages/Search.tsx` | Search | **BUILD** |
| `main-blog.liquid`, `main-article.liquid`, `featured-blog.liquid` | `src/pages/Blog.tsx`, `src/pages/Article.tsx` | Blog, Article | **BUILD** |
| `main-page.liquid`, `contact-form.liquid`, `page.htmlsitemap.liquid` | `src/pages/Page.tsx`, `src/pages/ContactPage.tsx`, `src/pages/HtmlSitemap.tsx` | Pages | **BUILD** |
| `main-list-collections.liquid`, `main-404.liquid`, `gift_card.liquid` | `src/pages/CollectionsList.tsx`, `src/pages/NotFound.tsx`, `src/pages/GiftCard.tsx` | Utility | **BUILD** |
| `main-login`, `main-register`, `main-reset-password`, `main-account`, `main-addresses`, `main-order` | `src/pages/Account.tsx` | Account | **BUILD** (UI + interface) |
| `scroll-top.liquid` | `src/components/BackToTop.tsx` | Global | **BUILD** |
| `interakt-whatsapp` app embed | `src/components/WhatsAppButton.tsx` | Global | **REPLACE** |
| `icon-*.liquid` | `src/components/Icon.tsx` | Global | **BUILD** |
| `age-verification`, `compare`, `countdown`, `popup`, `video*`, `testimonials`, `selleasy`, `glance-ai`, `oxi-social-login`, `layout-get-preloader` | — | — | **SKIP** |
