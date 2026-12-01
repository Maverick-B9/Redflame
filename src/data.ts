// RedFlame Storefront Data, Brand Constants & Mock Fixtures (PDF Sections 5, 6, 8 & Appendix 1)
import { LIVE_COLLECTION_SEEDS } from './liveCatalogData';

export interface ProductImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  selectedOptions: { name: string; value: string }[];
  availableForSale: boolean;
  price: number;
  compareAtPrice?: number;
  sku: string;
}

export interface ColourSibling {
  handle: string;
  colour: string;
  hex: string;
  image: string;
}

export interface SwatchDot {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  descriptionHtml: string;
  vendor: string;
  productType: string;
  tags: string[];
  images: ProductImage[];
  options: { name: string; values: string[] }[];
  variants: ProductVariant[];
  seo: { title: string; description: string };
  colour?: string;
  fit?: string;
  sleeve?: string;
  pattern?: string;
  fabric?: string;
  collectionHandles: string[];
  colourSiblings?: ColourSibling[];
  colourSwatches?: SwatchDot[];
  sizeChartType?: 'shirt' | 'trouser' | 'tshirt';
}

export interface MenuItem {
  label: string;
  href: string;
  external?: boolean;
  children?: MenuItem[];
}

export interface CollectionInfo {
  handle: string;
  title: string;
  description?: string;
  bannerImage?: string;
  subCategories?: { label: string; href: string }[];
}

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

export interface FacetGroup {
  key: 'size' | 'colour' | 'price' | 'fit' | 'sleeve' | 'pattern' | 'discount' | 'productType';
  label: string;
  options: FacetOption[];
}

export interface Article {
  slug: string;
  title: string;
  publishedAt: string;
  author: string;
  image: string;
  excerpt: string;
  contentHtml: string;
  tags: string[];
}

export interface PageContent {
  handle: string;
  title: string;
  contentHtml: string;
}

export interface OfferItem {
  code?: string;
  description: string;
}

// Currency & formatting (PDF Section 8: INR, ₹ prefix, en-IN grouping, no decimals when .00)
export function inr(amount: number): string {
  const isWhole = Math.abs(amount - Math.round(amount)) < 0.005;
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  }).format(amount);
  return `₹ ${formatted}`;
}

export function discount(price: number, compareAt?: number): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

// Shopify CDN image resizing helper (PDF Section 8)
export function shopifyImage(url: string, width: number): string {
  if (!url) return '';
  const normalized = url.startsWith('//') ? `https:${url}` : url;
  if (!normalized.includes('cdn.shopify.com') && !normalized.includes('redflame.in/cdn/')) {
    return normalized;
  }
  const sep = normalized.includes('?') ? '&' : '?';
  if (/[?&]width=\d+/.test(normalized)) {
    return normalized.replace(/([?&]width=)\d+/, `$1${width}`);
  }
  return `${normalized}${sep}width=${width}`;
}

export const SITE_URL = 'https://redflame.in';
export const COMPANY_ADDRESS =
  'STORI FASHIONS PVT LTD, #90/1/11, Vaishnodevi Industrial Estate, Phase 2, Bheemenahalli Village, Bidadi, Bangalore - 562109';

// Announcement bar (captured from live https://redflame.in)
export const ANNOUNCEMENTS: string[] = [
  'Use Code WELCOME10 and Get Flat 10% Off on First Purchase',
  'Use code CART15 and Get flat 15% off on orders above ₹1999',
];

// Menus (captured from live https://redflame.in)
export const MENUS: Record<string, MenuItem[]> = {
  'redflame-menu': [
    { label: 'New Arrivals', href: '/collections/red-flame-new-arrivals' },
    { label: 'Trending', href: '/collections/trending' },
    {
      label: 'Shop by Category',
      href: '/collections/red-flame-shirts',
      children: [
        { label: 'Shirts', href: '/collections/red-flame-shirts' },
        { label: 'Polos', href: '/collections/polo-t-shirt' },
        { label: 'T-Shirts', href: '/collections/t-shirt' },
        { label: 'Kurtas', href: '/collections/kurta' },
        { label: 'Overshirts & Jackets', href: '/collections/overshirts-and-jackets' },
        { label: 'Trousers', href: '/collections/red-flame-trousers' },
        { label: 'Shorts', href: '/collections/red-flame-shorts' },
        { label: 'Co-ords', href: '/collections/co-ord-set' },
        { label: 'Sweatshirts', href: '/collections/red-flame-sweatshirts' },
        { label: 'Jeans', href: '/collections/jeans' },
      ],
    },
    { label: 'Sale', href: '/collections/sale' },
    {
      label: 'Need Help?',
      href: 'https://redflame.in/apps/return_prime',
      external: true,
      children: [
        { label: 'Return Exchange Request', href: 'https://redflame.in/apps/return_prime', external: true },
        { label: 'Call us - 080 22044222 ( Monday to Saturday 10:30am to 5:30pm)', href: 'tel:08022044222', external: true },
      ],
    },
  ],
  'terms-policie': [
    { label: 'Privacy Policy', href: '/pages/privacy-policy' },
    { label: 'Terms of Service', href: '/pages/terms-of-service' },
    { label: 'Request Return/Exchange', href: 'https://redflame.in/apps/return_prime', external: true },
    { label: 'Return Policy', href: '/pages/returns-policy' },
    { label: 'Blogs', href: '/blogs/post' },
  ],
  'company-info': [
    { label: 'Shipping Info', href: '/pages/shipping-info' },
    { label: 'Payment Policy', href: '/pages/payment-policy' },
    { label: 'Contact Us', href: '/pages/contact-us' },
    { label: 'Sitemap', href: '/pages/htmlsitemap' },
  ],
  'our-brands': [{ label: 'Red Flame', href: '/' }],
};

// Hero slides (active slides only, from templates/index.json + live DOM)
export const DESKTOP_HERO_SLIDES = [
  {
    image: 'https://redflame.in/cdn/shop/files/RF_BANNER44.png?v=1775202701',
    href: '/collections/red-flame-shirts',
    alt: 'Red Flame Shirts Collection',
  },
  {
    image: 'https://redflame.in/cdn/shop/files/desktop_2.png?v=1786459672',
    href: '/collections/red-flame-shirts',
    alt: 'Red Flame Casual Shirts',
  },
  {
    image: 'https://redflame.in/cdn/shop/files/desktop_3.png?v=1786459797',
    href: '/collections/red-flame-new-arrivals',
    alt: 'Red Flame New Arrivals',
  },
  {
    image: 'https://redflame.in/cdn/shop/files/WhatsApp_Image_2025-11-27_at_11.41.34_AM.jpg?v=1764227903',
    href: '/collections/t-shirt',
    alt: 'Red Flame T-Shirts',
  },
];

export const MOBILE_HERO_SLIDES = [
  {
    image: 'https://redflame.in/cdn/shop/files/rf_1240x1240_975da04d-6d6f-4680-aa27-3294a46e76ba.png?v=1775208374',
    href: '/collections/red-flame-shirts',
    alt: 'Red Flame Shirts Collection',
  },
  {
    image: 'https://redflame.in/cdn/shop/files/mobile_2.png?v=1786459750',
    href: '/collections/red-flame-shirts',
    alt: 'Red Flame Casual Shirts',
  },
  {
    image: 'https://redflame.in/cdn/shop/files/mobile_3.png?v=1786459834',
    href: '/collections/red-flame-new-arrivals',
    alt: 'Red Flame New Arrivals',
  },
  {
    image: 'https://redflame.in/cdn/shop/files/elevate_1240_x_1240_px.png?v=1765279934',
    href: '/collections/red-flame-new-arrivals',
    alt: 'Elevate Your Style - New Arrivals',
  },
  {
    image: 'https://redflame.in/cdn/shop/files/Everyday_Ease_1240_x_1240_px_1.jpg?v=1764224298',
    href: '/collections/t-shirt',
    alt: 'Everyday Ease T-Shirts',
  },
];

// Shop by Category tiles (PDF Appendix 1.2)
export const SHOP_BY_CATEGORY = [
  {
    label: 'SHIRTS',
    href: '/collections/red-flame-shirts',
    image: 'https://cdn.shopify.com/s/files/1/0369/6076/4041/files/Frame_1000006779.png?v=1775459918',
  },
  {
    label: 'T-SHIRTS',
    href: '/collections/t-shirt',
    image: 'https://cdn.shopify.com/s/files/1/0369/6076/4041/files/Tshirt_tile_8b3e9591-7714-4c4d-bec8-80a10f42a94f.png?v=1775215808',
  },
  {
    label: 'TRAVEL PANT',
    href: '/collections/red-flame-trousers?uff_bsouiu_tags=Travel%20Pant',
    image: 'https://cdn.shopify.com/s/files/1/0369/6076/4041/files/TRAVEL_PANT_TILE.png?v=1775215808',
  },
  {
    label: 'TROUSERS',
    href: '/collections/Trouser',
    image: 'https://cdn.shopify.com/s/files/1/0369/6076/4041/files/Trousers_tile_99c57fff-bcff-47ec-90ef-9c0e76d4f53a.png?v=1775215808',
  },
];

// Trust Strip items (PDF Appendix 1.3, self-hosted SVGs in public/icons/)
export const TRUST_STRIP_ITEMS = [
  { line1: 'Free', line2: 'Shipping', icon: '/icons/trust-shipping.svg', alt: 'Free-Shipping' },
  { line1: 'Easy Returns &', line2: 'Exchange', icon: '/icons/trust-returns.svg', alt: 'Easy-Returns-Exchange' },
  { line1: 'Premium', line2: 'Quality', icon: '/icons/trust-quality.svg', alt: 'Premium-quality' },
  { line1: 'COD', line2: 'Available', icon: '/icons/trust-cod.svg', alt: 'COD-available' },
  { line1: 'Safe & Secure', line2: 'Payment', icon: '/icons/trust-payment.svg', alt: 'Safe-Secure-payment' },
];

// PDP BEST OFFERS (PDF Section 6.3 & live capture)
export const DEFAULT_OFFERS: OfferItem[] = [
  { code: 'WELCOME-10', description: 'Flat 10% off on your First Purchase. *TnC Apply.' },
  { code: 'CART15', description: 'Get flat 15% off on orders above ₹1999' },
];

export const COLLECTION_296770764937_OFFERS: OfferItem[] = [
  { code: 'WELCOME-10', description: 'Flat 10% off on your First Purchase. *TnC Apply.' },
  { description: 'Get flat 10% off on orders above ₹1599' },
];

// New Arrival 12 handles in exact order (PDF Appendix 1.1)
export const NEW_ARRIVAL_HANDLES: string[] = [
  'boxy-fit-knit-shirt',
  'dark-green-plain-linen-shirt-core-33324-27',
  'relaxed-fit-floral-print-shirt-rfsh-42711-a',
  'boxy-fit-zipped-shirt-rfsh-42449-h',
  'olive-plain-casual-cargo-denim-dfbt-81990-c',
  'grey-plain-casual-trouser-rfbt-72302-a',
  'navy-striped-casual-travel-pant-rftp-72299-d',
  'brown-plain-casual-travel-pant-rftp-72148-c',
  'olive-plain-long-sleeve-casual-over-shirt-rfos-44471-b',
  'blue-plain-long-sleeve-casual-over-shirt-rfos-44697-a',
  'grey-plain-long-sleeve-casual-over-shirt-rfos-41886-l',
  'green-plain-long-sleeve-casual-over-shirt-rfos-41886-k',
];

const SHIRT_SUBCATS = [
  { label: 'All', href: '/collections/red-flame-shirts' },
  { label: 'Printed', href: '/collections/red-flame-printed-shirts' },
  { label: 'Checked', href: '/collections/red-flame-checked-shirts' },
  { label: 'Striped', href: '/collections/red-flame-striped-shirts' },
  { label: 'Resort', href: '/collections/resort-shirts' },
  { label: 'Linen', href: '/collections/red-flame-linen-shirts' },
  { label: 'Denim', href: '/collections/red-flame-denim-shirts' },
  { label: 'Short Sleeve', href: '/collections/short-sleeve-shirt' },
  { label: 'Overshirts', href: '/collections/red-flame-over-shirts' },
];

const POLO_SUBCATS = [
  { label: 'All', href: '/collections/polo-t-shirt' },
  { label: 'Solid', href: '/collections/solid-polo' },
  { label: 'Printed', href: '/collections/printed-polo' },
];

const TSHIRT_SUBCATS = [
  { label: 'All', href: '/collections/t-shirt' },
  { label: 'Solid', href: '/collections/solid-t-shirts' },
  { label: 'Printed', href: '/collections/printed-t-shirts' },
  { label: 'Relaxed fit', href: '/collections/relaxed-fit-t-shirt' },
];

const KURTA_SUBCATS = [
  { label: 'All', href: '/collections/kurta' },
  { label: 'Solid', href: '/collections/solid-kurta' },
  { label: 'Printed', href: '/collections/printed-kurtas' },
  { label: 'Denim', href: '/collections/denim-kurtas' },
  { label: 'Linen', href: '/collections/linen-kurta' },
];

const OVERSHIRT_SUBCATS = [
  { label: 'All', href: '/collections/overshirts-and-jackets' },
  { label: 'Overshirts', href: '/collections/overshirts' },
  { label: 'Shackets', href: '/collections/shackets' },
  { label: 'Jackets', href: '/collections/red-flame-jackets' },
  { label: 'Bomber', href: '/collections/bomber-jackets' },
  { label: 'Puffer', href: '/collections/puffer' },
];

const TROUSER_SUBCATS = [
  { label: 'All', href: '/collections/red-flame-trousers' },
  { label: 'Slim fit', href: '/collections/slim-fit-trousers' },
  { label: 'Skinny fit', href: '/collections/skinny-fit-jeans' },
  { label: 'Relaxed fit', href: '/collections/relaxed-fit-trousers' },
  { label: 'Cargo Trousers', href: '/collections/red-flame-cargo-trousers' },
  { label: 'Tracks & joggers', href: '/collections/tracks-jogger' },
  { label: '4-way stretch', href: '/collections/4-way-stretch-trousers' },
  { label: 'Travel pants', href: '/collections/travel-pants' },
];

const SHORTS_SUBCATS = [
  { label: 'All', href: '/collections/red-flame-shorts' },
  { label: 'Cargo', href: '/collections/red-flame-cargo-shorts' },
  { label: 'Knit', href: '/collections/knit-shorts' },
  { label: 'Plain', href: '/collections/Plain-shorts' },
];

const SWEATSHIRT_SUBCATS = [
  { label: 'All', href: '/collections/red-flame-sweatshirts' },
  { label: 'Crew neck', href: '/collections/crew-neck-sweatshirts' },
  { label: 'Hooded', href: '/collections/hooded-sweatshirts' },
  { label: 'Zipped', href: '/collections/zipped-sweatshirts' },
  { label: 'Printed', href: '/collections/printed-sweatshirts' },
];

const JEANS_SUBCATS = [
  { label: 'Relaxed Fit Jeans', href: '/collections/relaxed-fit-jeans' },
  { label: 'Slim Fit Jeans', href: '/collections/slim-fit-jeans-1' },
  { label: 'Straight Fit Jeans', href: '/collections/straight-fit-jeans' },
];

export const COLLECTIONS_META: Record<string, CollectionInfo> = {
  // Shirts group
  'red-flame-shirts': { handle: 'red-flame-shirts', title: 'Shirts For Men', subCategories: SHIRT_SUBCATS },
  'red-flame-printed-shirts': { handle: 'red-flame-printed-shirts', title: 'Printed Shirts For Men', subCategories: SHIRT_SUBCATS },
  'red-flame-checked-shirts': { handle: 'red-flame-checked-shirts', title: 'Checked Shirts For Men', subCategories: SHIRT_SUBCATS },
  'red-flame-striped-shirts': { handle: 'red-flame-striped-shirts', title: 'Striped Shirts For Men', subCategories: SHIRT_SUBCATS },
  'resort-shirts': { handle: 'resort-shirts', title: 'Resort Shirts For Men', subCategories: SHIRT_SUBCATS },
  'red-flame-linen-shirts': { handle: 'red-flame-linen-shirts', title: 'Linen Shirts For Men', subCategories: SHIRT_SUBCATS },
  'red-flame-denim-shirts': { handle: 'red-flame-denim-shirts', title: 'Denim Shirts For Men', subCategories: SHIRT_SUBCATS },
  'short-sleeve-shirt': { handle: 'short-sleeve-shirt', title: 'Short Sleeve Shirts For Men', subCategories: SHIRT_SUBCATS },
  'red-flame-over-shirts': { handle: 'red-flame-over-shirts', title: 'Overshirts For Men', subCategories: SHIRT_SUBCATS },

  // Polos group
  'polo-t-shirt': { handle: 'polo-t-shirt', title: 'Polo T-shirt', subCategories: POLO_SUBCATS },
  'solid-polo': { handle: 'solid-polo', title: 'Solid Polo T-Shirts', subCategories: POLO_SUBCATS },
  'printed-polo': { handle: 'printed-polo', title: 'Printed Polo T-Shirts', subCategories: POLO_SUBCATS },

  // T-Shirts group
  't-shirt': { handle: 't-shirt', title: 'T-Shirts For Men', subCategories: TSHIRT_SUBCATS },
  'solid-t-shirts': { handle: 'solid-t-shirts', title: 'Solid T-Shirts For Men', subCategories: TSHIRT_SUBCATS },
  'printed-t-shirts': { handle: 'printed-t-shirts', title: 'Printed T-Shirts For Men', subCategories: TSHIRT_SUBCATS },
  'relaxed-fit-t-shirt': { handle: 'relaxed-fit-t-shirt', title: 'Relaxed Fit T-Shirts', subCategories: TSHIRT_SUBCATS },
  'crew-neck-t-shirt': { handle: 'crew-neck-t-shirt', title: 'Crew Neck T-Shirts', subCategories: TSHIRT_SUBCATS },

  // Kurtas group
  kurta: { handle: 'kurta', title: 'Kurta For Men', subCategories: KURTA_SUBCATS },
  'solid-kurta': { handle: 'solid-kurta', title: 'Solid Kurtas For Men', subCategories: KURTA_SUBCATS },
  'printed-kurtas': { handle: 'printed-kurtas', title: 'Printed Kurtas For Men', subCategories: KURTA_SUBCATS },
  'denim-kurtas': { handle: 'denim-kurtas', title: 'Denim Kurtas For Men', subCategories: KURTA_SUBCATS },
  'linen-kurta': { handle: 'linen-kurta', title: 'Linen Kurtas For Men', subCategories: KURTA_SUBCATS },

  // Overshirts & Jackets group
  'overshirts-and-jackets': { handle: 'overshirts-and-jackets', title: 'Overshirts and jackets', subCategories: OVERSHIRT_SUBCATS },
  overshirts: { handle: 'overshirts', title: 'Overshirts', subCategories: OVERSHIRT_SUBCATS },
  shackets: { handle: 'shackets', title: 'Shackets', subCategories: OVERSHIRT_SUBCATS },
  'red-flame-jackets': { handle: 'red-flame-jackets', title: 'Jackets For Men', subCategories: OVERSHIRT_SUBCATS },
  'bomber-jackets': { handle: 'bomber-jackets', title: 'Bomber Jackets', subCategories: OVERSHIRT_SUBCATS },
  puffer: { handle: 'puffer', title: 'Puffer Jackets', subCategories: OVERSHIRT_SUBCATS },

  // Trousers group
  'red-flame-trousers': { handle: 'red-flame-trousers', title: 'Trousers For Men', subCategories: TROUSER_SUBCATS },
  'slim-fit-trousers': { handle: 'slim-fit-trousers', title: 'Slim Fit Trousers', subCategories: TROUSER_SUBCATS },
  'skinny-fit-jeans': { handle: 'skinny-fit-jeans', title: 'Skinny Fit Trousers', subCategories: TROUSER_SUBCATS },
  'relaxed-fit-trousers': { handle: 'relaxed-fit-trousers', title: 'Relaxed Fit Trousers', subCategories: TROUSER_SUBCATS },
  'red-flame-cargo-trousers': { handle: 'red-flame-cargo-trousers', title: 'Cargo Trousers', subCategories: TROUSER_SUBCATS },
  'tracks-jogger': { handle: 'tracks-jogger', title: 'Tracks & Joggers', subCategories: TROUSER_SUBCATS },
  '4-way-stretch-trousers': { handle: '4-way-stretch-trousers', title: '4-Way Stretch Trousers', subCategories: TROUSER_SUBCATS },
  'travel-pants': { handle: 'travel-pants', title: 'Travel Pants', subCategories: TROUSER_SUBCATS },
  Trouser: { handle: 'Trouser', title: 'Trouser' },

  // Shorts group
  'red-flame-shorts': { handle: 'red-flame-shorts', title: 'Shorts For Men', subCategories: SHORTS_SUBCATS },
  'red-flame-cargo-shorts': { handle: 'red-flame-cargo-shorts', title: 'Cargo Shorts', subCategories: SHORTS_SUBCATS },
  'knit-shorts': { handle: 'knit-shorts', title: 'Knit Shorts', subCategories: SHORTS_SUBCATS },
  'Plain-shorts': { handle: 'Plain-shorts', title: 'Plain Shorts', subCategories: SHORTS_SUBCATS },

  // Sweatshirts group
  'red-flame-sweatshirts': { handle: 'red-flame-sweatshirts', title: 'Sweatshirts For Men', subCategories: SWEATSHIRT_SUBCATS },
  'crew-neck-sweatshirts': { handle: 'crew-neck-sweatshirts', title: 'Crew Neck Sweatshirts', subCategories: SWEATSHIRT_SUBCATS },
  'hooded-sweatshirts': { handle: 'hooded-sweatshirts', title: 'Hooded Sweatshirts', subCategories: SWEATSHIRT_SUBCATS },
  'zipped-sweatshirts': { handle: 'zipped-sweatshirts', title: 'Zipped Sweatshirts', subCategories: SWEATSHIRT_SUBCATS },
  'printed-sweatshirts': { handle: 'printed-sweatshirts', title: 'Printed Sweatshirts', subCategories: SWEATSHIRT_SUBCATS },

  // Jeans group
  jeans: { handle: 'jeans', title: 'Jeans', subCategories: JEANS_SUBCATS },
  'relaxed-fit-jeans': { handle: 'relaxed-fit-jeans', title: 'Relaxed Fit Jeans', subCategories: JEANS_SUBCATS },
  'slim-fit-jeans-1': { handle: 'slim-fit-jeans-1', title: 'Slim Fit Jeans', subCategories: JEANS_SUBCATS },
  'straight-fit-jeans': { handle: 'straight-fit-jeans', title: 'Straight Fit Jeans', subCategories: JEANS_SUBCATS },

  // Standalone collections
  'red-flame-new-arrivals': { handle: 'red-flame-new-arrivals', title: 'New Arrivals' },
  trending: { handle: 'trending', title: 'Trending' },
  'co-ord-set': { handle: 'co-ord-set', title: 'Co-ords Set For Men' },
  sale: { handle: 'sale', title: 'Sale' },
  'red-flame-corduroy': { handle: 'red-flame-corduroy', title: 'Corduroy' },
  all: { handle: 'all', title: 'All Products' },
};

// Helper to build mock variants
function makeShirtVariants(price: number, compareAt: number, skuBase: string, soldOutSizes: string[] = []): ProductVariant[] {
  const sizes = ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'];
  return sizes.map((s) => ({
    id: `${skuBase}-${s}`,
    title: s,
    selectedOptions: [{ name: 'Size', value: s }],
    availableForSale: !soldOutSizes.includes(s),
    price,
    compareAtPrice: compareAt,
    sku: `${skuBase}-${s.split('/')[0]}`,
  }));
}

function makeTrouserVariants(price: number, compareAt: number, skuBase: string, soldOutSizes: string[] = []): ProductVariant[] {
  const sizes = ['28', '30', '32', '34', '36', '38'];
  return sizes.map((s) => ({
    id: `${skuBase}-${s}`,
    title: s,
    selectedOptions: [{ name: 'Size', value: s }],
    availableForSale: !soldOutSizes.includes(s),
    price,
    compareAtPrice: compareAt,
    sku: `${skuBase}-${s}`,
  }));
}

// MOCK DATA: 12 real Appendix 1 products + 12 plausible sibling products (24 total, PDF Section 8)
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'gid://shopify/Product/1',
    handle: 'boxy-fit-knit-shirt',
    title: 'Boxy Fit Knit Shirt',
    descriptionHtml:
      '<ul><li>Relaxed boxy fit silhouette</li><li>Breathable textured knit fabric</li><li>Camp collar with button-down front</li><li>Half sleeves for effortless summer styling</li><li>100% Cotton</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'Resort', 'Boxy Fit', 'Short Sleeves', 'Cream'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/5RFSH-42689-A_2.jpg?v=1787211725', width: 1066, height: 1386, alt: 'Boxy Fit Knit Shirt Cream Front' },
      { url: 'https://redflame.in/cdn/shop/files/1RFSH-42689-A_3.jpg?v=1787211725', width: 1066, height: 1386, alt: 'Boxy Fit Knit Shirt Cream Back' },
      { url: 'https://redflame.in/cdn/shop/files/2RFSH-42689-A_5.jpg?v=1787211725', width: 1066, height: 1386, alt: 'Boxy Fit Knit Shirt Cream Side' },
      { url: 'https://redflame.in/cdn/shop/files/4RFSH-42689-A_4.jpg?v=1787211725', width: 1066, height: 1386, alt: 'Boxy Fit Knit Shirt Cream Detail' },
      { url: 'https://redflame.in/cdn/shop/files/6RFSH-42689-A_1.jpg?v=1787211725', width: 1066, height: 1386, alt: 'Boxy Fit Knit Shirt Cream Look' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1169, 1299, 'RFSH-42689-A', ['S/36', '3XL/46']),
    seo: { title: 'Boxy Fit Knit Shirt | Red Flame', description: 'Shop Boxy Fit Knit Shirt in Cream from Red Flame.' },
    colour: 'Cream',
    fit: 'Boxy Fit',
    sleeve: 'Short Sleeves',
    pattern: 'Textured',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-new-arrivals', 'red-flame-shirts', 'resort-shirts', 'trending', 'sale', 'all'],
    sizeChartType: 'shirt',
    colourSwatches: [
      { name: 'Black', hex: '#111111' },
      { name: 'Cream', hex: '#EDE6D6' },
    ],
    colourSiblings: [
      { handle: 'boxy-fit-knit-shirt-black', colour: 'Black', hex: '#111111', image: 'https://redflame.in/cdn/shop/files/5RFSH-42689-A_2.jpg?v=1787211725' },
      { handle: 'boxy-fit-knit-shirt', colour: 'Cream', hex: '#EDE6D6', image: 'https://redflame.in/cdn/shop/files/5RFSH-42689-A_2.jpg?v=1787211725' },
    ],
  },
  {
    id: 'gid://shopify/Product/2',
    handle: 'dark-green-plain-linen-shirt-core-33324-27',
    title: 'Linen Cotton Blend Shirt',
    descriptionHtml:
      '<ul><li>Regular fit everyday linen-cotton blend</li><li>Spread collar with full sleeves</li><li>Breathable weave ideal for warm weather</li><li>Linen Cotton Blend</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'Linen', 'Regular Fit', 'Long Sleeves', 'Dark Green'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/CORE-33324-27_1_2f283727-1ffb-407d-aea7-ff1bc2f40a31.jpg?v=1787304504', width: 1066, height: 1386, alt: 'Linen Cotton Blend Shirt Dark Green' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1259, 1399, 'CORE-33324-27'),
    seo: { title: 'Linen Cotton Blend Shirt | Red Flame', description: 'Shop Dark Green Linen Cotton Blend Shirt from Red Flame.' },
    colour: 'Green',
    fit: 'Regular Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Linen',
    collectionHandles: ['red-flame-new-arrivals', 'red-flame-shirts', 'red-flame-linen-shirts', 'trending', 'sale', 'all'],
    colourSwatches: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#111111' },
      { name: 'Cream', hex: '#EDE6D6' },
      { name: 'Navy', hex: '#1E2942' },
      { name: 'Dark Green', hex: '#233B2C' },
      { name: 'Natural', hex: '#D8CFC2' },
    ],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/3',
    handle: 'relaxed-fit-floral-print-shirt-rfsh-42711-a',
    title: 'Relaxed Fit Floral Print Shirt',
    descriptionHtml:
      '<ul><li>Relaxed fit camp collar shirt</li><li>All-over tropical floral print</li><li>Soft breathable cotton</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'Printed', 'Relaxed Fit', 'Short Sleeves', 'Cream'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFSH-42711-A_1_9bdc98ea-765c-4580-8c58-7dc447cc31fb.jpg?v=1741761031', width: 1066, height: 1386, alt: 'Relaxed Fit Floral Print Shirt' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(899, 999, 'RFSH-42711-A', ['3XL/46']),
    seo: { title: 'Relaxed Fit Floral Print Shirt | Red Flame', description: 'Shop Relaxed Fit Floral Print Shirt from Red Flame.' },
    colour: 'Cream',
    fit: 'Relaxed Fit',
    sleeve: 'Short Sleeves',
    pattern: 'Printed',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-new-arrivals', 'red-flame-shirts', 'red-flame-printed-shirts', 'resort-shirts', 'sale', 'all'],
    colourSwatches: [
      { name: 'Cream', hex: '#EDE6D6' },
      { name: 'Green', hex: '#6A8374' },
    ],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/4',
    handle: 'boxy-fit-zipped-shirt-rfsh-42449-h',
    title: 'Boxy Fit Zipped Shirt',
    descriptionHtml:
      '<ul><li>Boxy fit modern zipped shirt</li><li>Clean concealed front zip closure</li><li>Short sleeves, crisp cotton twill</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'Boxy Fit', 'Short Sleeves', 'Navy'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFSH-42449-H_1_a8c5dd03-8ff5-42a9-b380-ec91f41d0670.jpg?v=1741760685', width: 1066, height: 1386, alt: 'Boxy Fit Zipped Shirt Navy' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(809, 899, 'RFSH-42449-H'),
    seo: { title: 'Boxy Fit Zipped Shirt | Red Flame', description: 'Shop Boxy Fit Zipped Shirt from Red Flame.' },
    colour: 'Navy',
    fit: 'Boxy Fit',
    sleeve: 'Short Sleeves',
    pattern: 'Solid',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-new-arrivals', 'red-flame-shirts', 'short-sleeve-shirt', 'trending', 'sale', 'all'],
    colourSwatches: [
      { name: 'Grey', hex: '#6E737B' },
      { name: 'Navy', hex: '#1E2942' },
    ],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/5',
    handle: 'olive-plain-casual-cargo-denim-dfbt-81990-c',
    title: 'Relaxed Fit Canvas Cargo Trouser',
    descriptionHtml:
      '<ul><li>Relaxed fit utility cargo trouser</li><li>Heavyweight stretch cotton canvas</li><li>Multi-pocket functional styling</li></ul>',
    vendor: 'Red Flame',
    productType: 'Cargo Trouser',
    tags: ['Sale', 'Cargo Trouser', 'Trouser', 'Relaxed Fit', 'Olive'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/DFBT-81990-C-1_f39f855a-0d18-4a09-bd04-a974230bff4e.jpg?v=1766033355', width: 1066, height: 1386, alt: 'Relaxed Fit Canvas Cargo Trouser Olive' },
    ],
    options: [{ name: 'Size', values: ['28', '30', '32', '34', '36', '38'] }],
    variants: makeTrouserVariants(1439, 2799, 'DFBT-81990-C'),
    seo: { title: 'Relaxed Fit Canvas Cargo Trouser | Red Flame', description: 'Shop Olive Canvas Cargo Trouser from Red Flame.' },
    colour: 'Olive',
    fit: 'Relaxed Fit',
    pattern: 'Solid',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-new-arrivals', 'red-flame-trousers', 'Trouser', 'trending', 'sale', 'all'],
    colourSwatches: [
      { name: 'Khaki', hex: '#C3B091' },
      { name: 'Grey', hex: '#9CA3AF' },
      { name: 'Cream', hex: '#EDE6D6' },
      { name: 'Black', hex: '#111111' },
      { name: 'Olive', hex: '#6B7356' },
    ],
    sizeChartType: 'trouser',
  },
  {
    id: 'gid://shopify/Product/6',
    handle: 'grey-plain-casual-trouser-rfbt-72302-a',
    title: 'Relaxed Fit Stretch Trouser',
    descriptionHtml:
      '<ul><li>Relaxed fit 4-way stretch trouser</li><li>Clean pleated front with belt loops</li><li>All-day comfort stretch blend</li></ul>',
    vendor: 'Red Flame',
    productType: 'Trouser',
    tags: ['Sale', 'Trouser', '4-Way Stretch', 'Relaxed Fit', 'Grey'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFBT-72302-A-1_a334d5bc-6221-454f-8241-c845d4058564.jpg?v=1766033467', width: 1066, height: 1386, alt: 'Relaxed Fit Stretch Trouser Grey' },
    ],
    options: [{ name: 'Size', values: ['28', '30', '32', '34', '36', '38'] }],
    variants: makeTrouserVariants(1259, 2399, 'RFBT-72302-A', ['28']),
    seo: { title: 'Relaxed Fit Stretch Trouser | Red Flame', description: 'Shop Grey Relaxed Fit Stretch Trouser from Red Flame.' },
    colour: 'Grey',
    fit: 'Relaxed Fit',
    pattern: 'Solid',
    fabric: '4-Way Stretch',
    collectionHandles: ['red-flame-new-arrivals', 'red-flame-trousers', 'Trouser', '4-way-stretch-trousers', 'sale', 'all'],
    colourSwatches: [
      { name: 'Grey', hex: '#B9BDBF' },
      { name: 'Dark Grey', hex: '#4B5054' },
      { name: 'Brown', hex: '#6D5A4B' },
    ],
    sizeChartType: 'trouser',
  },
  {
    id: 'gid://shopify/Product/7',
    handle: 'navy-striped-casual-travel-pant-rftp-72299-d',
    title: 'Relaxed Tapered Fit Travel Trouser',
    descriptionHtml:
      '<ul><li>Relaxed tapered fit travel pant</li><li>Wrinkle-resistant stretch fabric</li><li>Elasticated back waist with concealed drawstring</li></ul>',
    vendor: 'Red Flame',
    productType: 'Travel Pant',
    tags: ['Sale', 'Travel Pant', 'Trouser', 'Relaxed Fit', 'Navy', 'Striped'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFTP-72299-D-1_1253ddd3-de04-47cb-b4ca-0325ad56f6a1.jpg?v=1766034611', width: 1066, height: 1386, alt: 'Relaxed Tapered Fit Travel Trouser Navy' },
    ],
    options: [{ name: 'Size', values: ['28', '30', '32', '34', '36', '38'] }],
    variants: makeTrouserVariants(1259, 2399, 'RFTP-72299-D'),
    seo: { title: 'Relaxed Tapered Fit Travel Trouser | Red Flame', description: 'Shop Navy Travel Pant from Red Flame.' },
    colour: 'Navy',
    fit: 'Relaxed Fit',
    pattern: 'Striped',
    fabric: '4-Way Stretch',
    collectionHandles: ['red-flame-new-arrivals', 'red-flame-trousers', 'Trouser', '4-way-stretch-trousers', 'trending', 'sale', 'all'],
    colourSwatches: [
      { name: 'Brown', hex: '#5A4637' },
      { name: 'Navy', hex: '#1E2942' },
      { name: 'Black', hex: '#111111' },
    ],
    sizeChartType: 'trouser',
  },
  {
    id: 'gid://shopify/Product/8',
    handle: 'brown-plain-casual-travel-pant-rftp-72148-c',
    title: 'Relaxed Tapered Fit Travel Trouser - Brown',
    descriptionHtml:
      '<ul><li>Relaxed tapered fit travel pant</li><li>Lightweight 4-way stretch weave</li><li>Side slash pockets &amp; back welt pockets</li></ul>',
    vendor: 'Red Flame',
    productType: 'Travel Pant',
    tags: ['Sale', 'Travel Pant', 'Trouser', 'Relaxed Fit', 'Brown'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFTP-72148-C-1_57a15e65-e313-485b-973b-c785fd7ec0c3.jpg?v=1766034425', width: 1066, height: 1386, alt: 'Relaxed Tapered Fit Travel Trouser Brown' },
    ],
    options: [{ name: 'Size', values: ['28', '30', '32', '34', '36', '38'] }],
    variants: makeTrouserVariants(1169, 2299, 'RFTP-72148-C'),
    seo: { title: 'Relaxed Tapered Fit Travel Trouser Brown | Red Flame', description: 'Shop Brown Travel Pant from Red Flame.' },
    colour: 'Brown',
    fit: 'Relaxed Fit',
    pattern: 'Solid',
    fabric: '4-Way Stretch',
    collectionHandles: ['red-flame-new-arrivals', 'red-flame-trousers', 'Trouser', 'sale', 'all'],
    colourSwatches: [
      { name: 'Grey', hex: '#C5C6C7' },
      { name: 'Dark Grey', hex: '#595A5C' },
      { name: 'Brown', hex: '#5B4D3D' },
      { name: 'Black', hex: '#111111' },
    ],
    sizeChartType: 'trouser',
  },
  {
    id: 'gid://shopify/Product/9',
    handle: 'olive-plain-long-sleeve-casual-over-shirt-rfos-44471-b',
    title: 'Cord Overshirt',
    descriptionHtml:
      '<ul><li>Structured corduroy overshirt</li><li>Twin chest flap pockets</li><li>Full sleeves with buttoned cuffs</li></ul>',
    vendor: 'Red Flame',
    productType: 'Over Shirt',
    tags: ['Sale', 'Over Shirt', 'Overshirts', 'Long Sleeves', 'Olive', 'corduroy'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFOS-44471-B-1_940680a6-fde2-4145-8780-33cd39e86174.jpg?v=1766032494', width: 1066, height: 1386, alt: 'Cord Overshirt Olive' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1169, 2299, 'RFOS-44471-B'),
    seo: { title: 'Cord Overshirt | Red Flame', description: 'Shop Olive Cord Overshirt from Red Flame.' },
    colour: 'Olive',
    fit: 'Regular Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Corduroy',
    collectionHandles: ['red-flame-new-arrivals', 'overshirts-and-jackets', 'red-flame-over-shirts', 'red-flame-corduroy', 'sale', 'all'],
    colourSwatches: [
      { name: 'White', hex: '#F3F2EE' },
      { name: 'Olive', hex: '#4B533F' },
    ],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/10',
    handle: 'blue-plain-long-sleeve-casual-over-shirt-rfos-44697-a',
    title: 'Vintage Denim Overshirt',
    descriptionHtml:
      '<ul><li>Washed vintage denim overshirt</li><li>Relaxed layering fit</li><li>100% Cotton Denim</li></ul>',
    vendor: 'Red Flame',
    productType: 'Over Shirt',
    tags: ['Sale', 'Over Shirt', 'Overshirts', 'Long Sleeves', 'Blue', 'denim'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFOS-44697-A-1_b2d26146-61d3-46f7-ab47-e8558f3062a1.jpg?v=1766032726', width: 1066, height: 1386, alt: 'Vintage Denim Overshirt Blue' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1349, 2599, 'RFOS-44697-A'),
    seo: { title: 'Vintage Denim Overshirt | Red Flame', description: 'Shop Vintage Denim Overshirt from Red Flame.' },
    colour: 'Blue',
    fit: 'Relaxed Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Denim',
    collectionHandles: ['red-flame-new-arrivals', 'overshirts-and-jackets', 'red-flame-over-shirts', 'red-flame-denim-shirts', 'sale', 'all'],
    colourSwatches: [
      { name: 'Blue', hex: '#3B5875' },
      { name: 'Black', hex: '#1F2326' },
    ],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/11',
    handle: 'grey-plain-long-sleeve-casual-over-shirt-rfos-41886-l',
    title: 'Utility Nylon Overshirt - Grey',
    descriptionHtml:
      '<ul><li>Lightweight water-repellent utility nylon</li><li>Snap-button front closure</li><li>Modern layering staple</li></ul>',
    vendor: 'Red Flame',
    productType: 'Over Shirt',
    tags: ['Sale', 'Over Shirt', 'Overshirts', 'Long Sleeves', 'Grey'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFOS-41886-L-1_52902bf8-f37b-464a-a317-6341bb3e301a.jpg?v=1765975643', width: 1066, height: 1386, alt: 'Utility Nylon Overshirt Grey' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1259, 2399, 'RFOS-41886-L'),
    seo: { title: 'Utility Nylon Overshirt Grey | Red Flame', description: 'Shop Grey Utility Nylon Overshirt from Red Flame.' },
    colour: 'Grey',
    fit: 'Regular Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Nylon',
    collectionHandles: ['red-flame-new-arrivals', 'overshirts-and-jackets', 'red-flame-over-shirts', 'sale', 'all'],
    colourSwatches: [
      { name: 'Sky Blue', hex: '#9BB9D4' },
      { name: 'Cream', hex: '#EDE6D6' },
      { name: 'Dark Grey', hex: '#4B5054' },
      { name: 'Black', hex: '#111111' },
      { name: 'Light Green', hex: '#8FA38E' },
    ],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/12',
    handle: 'green-plain-long-sleeve-casual-over-shirt-rfos-41886-k',
    title: 'Utility Nylon Overshirt - Light Green',
    descriptionHtml:
      '<ul><li>Lightweight water-repellent utility nylon</li><li>Snap-button front closure</li><li>Twin utility chest pockets</li></ul>',
    vendor: 'Red Flame',
    productType: 'Over Shirt',
    tags: ['Sale', 'Over Shirt', 'Overshirts', 'Long Sleeves', 'Green'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFOS-41886-K-1_cdf1339c-debf-4e56-9c51-885fd638ad35.jpg?v=1766032212', width: 1066, height: 1386, alt: 'Utility Nylon Overshirt Light Green' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1259, 2399, 'RFOS-41886-K'),
    seo: { title: 'Utility Nylon Overshirt Light Green | Red Flame', description: 'Shop Light Green Utility Nylon Overshirt from Red Flame.' },
    colour: 'Green',
    fit: 'Regular Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Nylon',
    collectionHandles: ['red-flame-new-arrivals', 'overshirts-and-jackets', 'red-flame-over-shirts', 'sale', 'all'],
    colourSwatches: [
      { name: 'Sky Blue', hex: '#9BB9D4' },
      { name: 'Cream', hex: '#EDE6D6' },
      { name: 'Dark Grey', hex: '#4B5054' },
      { name: 'Black', hex: '#111111' },
      { name: 'Light Green', hex: '#8FA38E' },
    ],
    sizeChartType: 'shirt',
  },
  // 12 plausible sibling / category products (mock)
  {
    id: 'gid://shopify/Product/13',
    handle: 'boxy-fit-knit-shirt-black',
    title: 'Boxy Fit Knit Shirt - Black',
    descriptionHtml: '<ul><li>Relaxed boxy fit silhouette</li><li>Breathable textured knit fabric</li><li>100% Cotton</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'Resort', 'Boxy Fit', 'Short Sleeves', 'Black'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/5RFSH-42689-A_2.jpg?v=1787211725', width: 1066, height: 1386, alt: 'Boxy Fit Knit Shirt Black' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1169, 1299, 'RFSH-42689-B'),
    seo: { title: 'Boxy Fit Knit Shirt Black | Red Flame', description: 'Shop Black Boxy Fit Knit Shirt.' },
    colour: 'Black',
    fit: 'Boxy Fit',
    sleeve: 'Short Sleeves',
    pattern: 'Textured',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-shirts', 'resort-shirts', 'sale', 'all'],
    sizeChartType: 'shirt',
    colourSiblings: [
      { handle: 'boxy-fit-knit-shirt-black', colour: 'Black', hex: '#111111', image: 'https://redflame.in/cdn/shop/files/5RFSH-42689-A_2.jpg?v=1787211725' },
      { handle: 'boxy-fit-knit-shirt', colour: 'Cream', hex: '#EDE6D6', image: 'https://redflame.in/cdn/shop/files/5RFSH-42689-A_2.jpg?v=1787211725' },
    ],
  },
  {
    id: 'gid://shopify/Product/14',
    handle: 'blue-bengal-stripe-oxford-shirt',
    title: 'Blue Bengal Stripe Oxford Shirt',
    descriptionHtml: '<ul><li>Classic regular fit oxford cotton</li><li>Spread collar, long sleeves</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'Striped', 'Regular Fit', 'Long Sleeves', 'Blue'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/CORE-33324-27_1_2f283727-1ffb-407d-aea7-ff1bc2f40a31.jpg?v=1787304504', width: 1066, height: 1386, alt: 'Blue Bengal Stripe Oxford Shirt' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1099, 2399, 'RFSH-OXF-01'),
    seo: { title: 'Blue Bengal Stripe Oxford Shirt | Red Flame', description: 'Shop Blue Bengal Stripe Oxford Shirt.' },
    colour: 'Blue',
    fit: 'Regular Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Striped',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-shirts', 'red-flame-striped-shirts', 'trending', 'sale', 'all'],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/15',
    handle: 'pink-bengal-stripe-oxford-shirt',
    title: 'Pink Bengal Stripe Oxford Shirt',
    descriptionHtml: '<ul><li>Classic regular fit oxford cotton</li><li>Spread collar, long sleeves</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'Striped', 'Regular Fit', 'Long Sleeves', 'Pink'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFSH-42711-A_1_9bdc98ea-765c-4580-8c58-7dc447cc31fb.jpg?v=1741761031', width: 1066, height: 1386, alt: 'Pink Bengal Stripe Oxford Shirt' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44', '3XL/46'] }],
    variants: makeShirtVariants(1099, 2399, 'RFSH-OXF-02'),
    seo: { title: 'Pink Bengal Stripe Oxford Shirt | Red Flame', description: 'Shop Pink Bengal Stripe Oxford Shirt.' },
    colour: 'Pink',
    fit: 'Regular Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Striped',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-shirts', 'red-flame-striped-shirts', 'sale', 'all'],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/16',
    handle: 'geometric-print-zip-polo-rfts-52969-a',
    title: 'Geometric Print Zip Polo T-Shirt',
    descriptionHtml: '<ul><li>Slim fit zip polo collar</li><li>Soft breathable cotton pique</li></ul>',
    vendor: 'Red Flame',
    productType: 'T-Shirt',
    tags: ['Sale', 'T-Shirt', 'Polo', 'Slim Fit', 'Short Sleeves', 'Navy'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFSH-42449-H_1_a8c5dd03-8ff5-42a9-b380-ec91f41d0670.jpg?v=1741760685', width: 1066, height: 1386, alt: 'Geometric Print Zip Polo' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44'] }],
    variants: makeShirtVariants(899, 1499, 'RFTS-52969-A'),
    seo: { title: 'Geometric Print Zip Polo T-Shirt | Red Flame', description: 'Shop Geometric Print Zip Polo.' },
    colour: 'Navy',
    fit: 'Slim Fit',
    sleeve: 'Short Sleeves',
    pattern: 'Printed',
    fabric: 'Cotton',
    collectionHandles: ['t-shirt', 'polo-t-shirt', 'trending', 'sale', 'all'],
    sizeChartType: 'tshirt',
  },
  {
    id: 'gid://shopify/Product/17',
    handle: 'relaxed-crew-neck-t-shirt-cream',
    title: 'Relaxed Crew Neck T-Shirt - Cream',
    descriptionHtml: '<ul><li>Heavyweight 240 GSM combed cotton</li><li>Relaxed drop-shoulder fit</li></ul>',
    vendor: 'Red Flame',
    productType: 'T-Shirt',
    tags: ['Sale', 'T-Shirt', 'Crew Neck', 'Relaxed Fit', 'Short Sleeves', 'Cream'],
    images: [
      { url: 'https://cdn.shopify.com/s/files/1/0369/6076/4041/files/Tshirt_tile_8b3e9591-7714-4c4d-bec8-80a10f42a94f.png?v=1775215808', width: 1066, height: 1386, alt: 'Relaxed Crew Neck T-Shirt Cream' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44'] }],
    variants: makeShirtVariants(799, 1299, 'RFTS-CRW-01'),
    seo: { title: 'Relaxed Crew Neck T-Shirt Cream | Red Flame', description: 'Shop Cream Crew Neck T-Shirt.' },
    colour: 'Cream',
    fit: 'Relaxed Fit',
    sleeve: 'Short Sleeves',
    pattern: 'Printed',
    fabric: 'Cotton',
    collectionHandles: ['t-shirt', 'crew-neck-t-shirt', 'sale', 'all'],
    sizeChartType: 'tshirt',
  },
  {
    id: 'gid://shopify/Product/18',
    handle: 'black-twill-urban-shirt-ussh-39434-b',
    title: 'Black Twill Urban Shirt',
    descriptionHtml: '<ul><li>Structured cotton twill weave</li><li>Spread collar, full sleeves</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'Solid', 'Slim Fit', 'Long Sleeves', 'Black'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFOS-41886-L-1_52902bf8-f37b-464a-a317-6341bb3e301a.jpg?v=1765975643', width: 1066, height: 1386, alt: 'Black Twill Urban Shirt' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44'] }],
    variants: makeShirtVariants(1199, 2199, 'USSH-39434-B'),
    seo: { title: 'Black Twill Urban Shirt | Red Flame', description: 'Shop Black Twill Urban Shirt.' },
    colour: 'Black',
    fit: 'Slim Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-shirts', 'trending', 'sale', 'all'],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/19',
    handle: 'green-4-way-stretch-travel-trouser-core-85104-a',
    title: 'Green 4-Way Stretch Travel Trouser',
    descriptionHtml: '<ul><li>4-way stretch performance fabric</li><li>Tapered fit for travel &amp; office</li></ul>',
    vendor: 'Red Flame',
    productType: 'Travel Pant',
    tags: ['Sale', 'Travel Pant', 'Trouser', '4-Way Stretch', 'Green'],
    images: [
      { url: 'https://cdn.shopify.com/s/files/1/0369/6076/4041/files/TRAVEL_PANT_TILE.png?v=1775215808', width: 1066, height: 1386, alt: 'Green 4-Way Stretch Travel Trouser' },
    ],
    options: [{ name: 'Size', values: ['28', '30', '32', '34', '36', '38'] }],
    variants: makeTrouserVariants(1399, 2499, 'CORE-85104-A'),
    seo: { title: 'Green 4-Way Stretch Travel Trouser | Red Flame', description: 'Shop Green 4-Way Stretch Travel Trouser.' },
    colour: 'Green',
    fit: 'Tapered Fit',
    pattern: 'Solid',
    fabric: '4-Way Stretch',
    collectionHandles: ['red-flame-trousers', 'Trouser', '4-way-stretch-trousers', 'sale', 'all'],
    sizeChartType: 'trouser',
  },
  {
    id: 'gid://shopify/Product/20',
    handle: 'beige-pleated-relaxed-trouser',
    title: 'Beige Pleated Relaxed Trouser',
    descriptionHtml: '<ul><li>Double-pleated tailored front</li><li>Soft cotton stretch twill</li></ul>',
    vendor: 'Red Flame',
    productType: 'Trouser',
    tags: ['Sale', 'Trouser', 'Relaxed Fit', 'Beige'],
    images: [
      { url: 'https://cdn.shopify.com/s/files/1/0369/6076/4041/files/Trousers_tile_99c57fff-bcff-47ec-90ef-9c0e76d4f53a.png?v=1775215808', width: 1066, height: 1386, alt: 'Beige Pleated Relaxed Trouser' },
    ],
    options: [{ name: 'Size', values: ['28', '30', '32', '34', '36', '38'] }],
    variants: makeTrouserVariants(1299, 2399, 'RFBT-72400-B'),
    seo: { title: 'Beige Pleated Relaxed Trouser | Red Flame', description: 'Shop Beige Pleated Relaxed Trouser.' },
    colour: 'Beige',
    fit: 'Relaxed Fit',
    pattern: 'Solid',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-trousers', 'Trouser', 'trending', 'sale', 'all'],
    sizeChartType: 'trouser',
  },
  {
    id: 'gid://shopify/Product/21',
    handle: 'ivory-linen-mandarin-kurta-shirt',
    title: 'Ivory Linen Mandarin Kurta',
    descriptionHtml: '<ul><li>Mandarin collar festive kurta</li><li>Breathable linen-cotton blend</li></ul>',
    vendor: 'Red Flame',
    productType: 'Kurta',
    tags: ['Sale', 'Kurta', 'Linen', 'Long Sleeves', 'Cream'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/5RFSH-42689-A_2.jpg?v=1787211725', width: 1066, height: 1386, alt: 'Ivory Linen Mandarin Kurta' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44'] }],
    variants: makeShirtVariants(1399, 2499, 'RFKT-101'),
    seo: { title: 'Ivory Linen Mandarin Kurta | Red Flame', description: 'Shop Ivory Linen Mandarin Kurta.' },
    colour: 'Cream',
    fit: 'Regular Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Linen',
    collectionHandles: ['kurta', 'sale', 'all'],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/22',
    handle: 'charcoal-crew-neck-sweatshirt',
    title: 'Charcoal Crew Neck Sweatshirt',
    descriptionHtml: '<ul><li>320 GSM brushed cotton fleece</li><li>Ribbed cuffs and hem</li></ul>',
    vendor: 'Red Flame',
    productType: 'Sweatshirt',
    tags: ['Sale', 'Sweatshirt', 'Long Sleeves', 'Grey'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFOS-41886-L-1_52902bf8-f37b-464a-a317-6341bb3e301a.jpg?v=1765975643', width: 1066, height: 1386, alt: 'Charcoal Crew Neck Sweatshirt' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44'] }],
    variants: makeShirtVariants(1199, 2299, 'RFSW-201'),
    seo: { title: 'Charcoal Crew Neck Sweatshirt | Red Flame', description: 'Shop Charcoal Crew Neck Sweatshirt.' },
    colour: 'Grey',
    fit: 'Regular Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Cotton',
    collectionHandles: ['red-flame-sweatshirts', 'crew-neck-sweatshirts', 'sale', 'all'],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/23',
    handle: 'olive-corduroy-relaxed-shirt',
    title: 'Olive Corduroy Relaxed Shirt',
    descriptionHtml: '<ul><li>Fine-wale 100% cotton corduroy</li><li>Relaxed fit, spread collar</li></ul>',
    vendor: 'Red Flame',
    productType: 'Shirt',
    tags: ['Sale', 'Shirt', 'corduroy', 'Long Sleeves', 'Olive'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFOS-44471-B-1_940680a6-fde2-4145-8780-33cd39e86174.jpg?v=1766032494', width: 1066, height: 1386, alt: 'Olive Corduroy Relaxed Shirt' },
    ],
    options: [{ name: 'Size', values: ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44'] }],
    variants: makeShirtVariants(1299, 2399, 'RFCD-301'),
    seo: { title: 'Olive Corduroy Relaxed Shirt | Red Flame', description: 'Shop Olive Corduroy Relaxed Shirt.' },
    colour: 'Olive',
    fit: 'Relaxed Fit',
    sleeve: 'Long Sleeves',
    pattern: 'Solid',
    fabric: 'Corduroy',
    collectionHandles: ['red-flame-shirts', 'red-flame-corduroy', 'sale', 'all'],
    sizeChartType: 'shirt',
  },
  {
    id: 'gid://shopify/Product/24',
    handle: 'indigo-tapered-stretch-jeans',
    title: 'Indigo Tapered Stretch Jeans',
    descriptionHtml: '<ul><li>Comfort stretch cotton denim</li><li>Classic 5-pocket styling</li></ul>',
    vendor: 'Red Flame',
    productType: 'Jeans',
    tags: ['Sale', 'Jeans', 'denim', 'Blue'],
    images: [
      { url: 'https://redflame.in/cdn/shop/files/RFOS-44697-A-1_b2d26146-61d3-46f7-ab47-e8558f3062a1.jpg?v=1766032726', width: 1066, height: 1386, alt: 'Indigo Tapered Stretch Jeans' },
    ],
    options: [{ name: 'Size', values: ['28', '30', '32', '34', '36', '38'] }],
    variants: makeTrouserVariants(1499, 2699, 'RFJN-401'),
    seo: { title: 'Indigo Tapered Stretch Jeans | Red Flame', description: 'Shop Indigo Tapered Stretch Jeans.' },
    colour: 'Blue',
    fit: 'Tapered Fit',
    pattern: 'Solid',
    fabric: 'Denim',
    collectionHandles: ['jeans', 'sale', 'all'],
    sizeChartType: 'trouser',
  },
];

// Merge 229 real products captured from live redflame.in collections
const _existingHandles = new Set(MOCK_PRODUCTS.map((p) => p.handle));
LIVE_COLLECTION_SEEDS.forEach((seed, idx) => {
  if (_existingHandles.has(seed.handle)) {
    const existing = MOCK_PRODUCTS.find((p) => p.handle === seed.handle);
    if (existing) {
      seed.collections.forEach((c) => {
        if (!existing.collectionHandles.includes(c)) existing.collectionHandles.push(c);
      });
    }
    return;
  }
  const lowerTitle = seed.title.toLowerCase();
  const isBottom =
    lowerTitle.includes('trouser') ||
    lowerTitle.includes('pant') ||
    lowerTitle.includes('jean') ||
    lowerTitle.includes('short') ||
    lowerTitle.includes('jogger') ||
    lowerTitle.includes('cargo') ||
    seed.collections.some((c) =>
      ['red-flame-trousers', 'red-flame-cargo-trousers', '4-way-stretch-trousers', 'travel-pants', 'red-flame-shorts', 'jeans'].includes(c)
    );
  const productType = lowerTitle.includes('t-shirt') || lowerTitle.includes('polo')
    ? 'T-Shirt'
    : lowerTitle.includes('kurta')
    ? 'Kurta'
    : lowerTitle.includes('sweatshirt') || lowerTitle.includes('hoodie')
    ? 'Sweatshirt'
    : lowerTitle.includes('jacket') || lowerTitle.includes('shacket') || lowerTitle.includes('overshirt')
    ? 'Over Shirt'
    : lowerTitle.includes('short')
    ? 'Shorts'
    : lowerTitle.includes('jean')
    ? 'Jeans'
    : lowerTitle.includes('trouser') || lowerTitle.includes('pant')
    ? 'Trouser'
    : 'Shirt';
  const colHandles = [...seed.collections, 'all'];
  if (colHandles.includes('red-flame-trousers') && !colHandles.includes('Trouser')) {
    colHandles.push('Trouser');
  }
  MOCK_PRODUCTS.push({
    id: `gid://shopify/Product/live-${idx + 100}`,
    handle: seed.handle,
    title: seed.title,
    descriptionHtml: `<ul><li>${seed.title}</li><li>Crafted for everyday comfort and modern styling</li><li>Red Flame Signature Collection</li></ul>`,
    vendor: 'Red Flame',
    productType,
    tags: ['Sale', productType],
    images: [{ url: seed.img, width: 1066, height: 1386, alt: seed.title }],
    options: [{ name: 'Size', values: isBottom ? ['28', '30', '32', '34', '36', '38'] : ['S/36', 'M/38', 'L/40', 'XL/42', '2XL/44'] }],
    variants: isBottom
      ? makeTrouserVariants(seed.price, seed.compareAt, `RF-L-${idx}`)
      : makeShirtVariants(seed.price, seed.compareAt, `RF-L-${idx}`),
    seo: { title: `${seed.title} | Red Flame`, description: `Shop ${seed.title} online at Red Flame.` },
    collectionHandles: colHandles,
    sizeChartType: isBottom ? 'trouser' : 'shirt',
  });
});

// Typed Instagram feed (PDF Section 6.1 #7)
export const INSTAGRAM_POSTS = [
  { image: 'https://redflame.in/cdn/shop/files/5RFSH-42689-A_2.jpg?v=1787211725', href: 'https://www.instagram.com/redflame_india/', alt: 'Red Flame Knit Shirt Look' },
  { image: 'https://redflame.in/cdn/shop/files/CORE-33324-27_1_2f283727-1ffb-407d-aea7-ff1bc2f40a31.jpg?v=1787304504', href: 'https://www.instagram.com/redflame_india/', alt: 'Red Flame Linen Shirt Look' },
  { image: 'https://redflame.in/cdn/shop/files/DFBT-81990-C-1_f39f855a-0d18-4a09-bd04-a974230bff4e.jpg?v=1766033355', href: 'https://www.instagram.com/redflame_india/', alt: 'Red Flame Cargo Trouser Look' },
  { image: 'https://redflame.in/cdn/shop/files/RFTP-72299-D-1_1253ddd3-de04-47cb-b4ca-0325ad56f6a1.jpg?v=1766034611', href: 'https://www.instagram.com/redflame_india/', alt: 'Red Flame Travel Pant Look' },
  { image: 'https://redflame.in/cdn/shop/files/RFOS-44471-B-1_940680a6-fde2-4145-8780-33cd39e86174.jpg?v=1766032494', href: 'https://www.instagram.com/redflame_india/', alt: 'Red Flame Cord Overshirt Look' },
  { image: 'https://redflame.in/cdn/shop/files/RFOS-44697-A-1_b2d26146-61d3-46f7-ab47-e8558f3062a1.jpg?v=1766032726', href: 'https://www.instagram.com/redflame_india/', alt: 'Red Flame Denim Overshirt Look' },
];

// Mock blog articles (PDF Section 6.6)
export const MOCK_ARTICLES: Article[] = [
  {
    slug: 'denim-styling-guide',
    title: 'How to Style Denim Overshirts for Every Season',
    publishedAt: '2026-10-15',
    author: 'Red Flame Editorial',
    image: 'https://redflame.in/cdn/shop/files/RFOS-44697-A-1_b2d26146-61d3-46f7-ab47-e8558f3062a1.jpg?v=1766032726',
    excerpt: 'Layering a structured denim overshirt over relaxed crew necks and travel trousers creates an effortless day-to-night silhouette.',
    contentHtml: '<p>Denim overshirts bridge the gap between a classic button-down and a lightweight jacket. Pair our Vintage Denim Overshirt with a cream knit tee and relaxed travel pants for clean proportion and all-day comfort.</p><p>Roll the cuffs slightly for warm afternoons, or button up over a crisp oxford shirt for evening outings.</p>',
    tags: ['Denim', 'Styling'],
  },
  {
    slug: 'blazer-styling-guide',
    title: 'Smart-Casual Layering: Shirts & Travel Trousers',
    publishedAt: '2026-09-28',
    author: 'Red Flame Editorial',
    image: 'https://redflame.in/cdn/shop/files/RFTP-72299-D-1_1253ddd3-de04-47cb-b4ca-0325ad56f6a1.jpg?v=1766034611',
    excerpt: 'Build a versatile work-to-weekend wardrobe with 4-way stretch travel trousers and breathable linen-cotton shirts.',
    contentHtml: '<p>Modern menswear balances sharp tailoring with unrestricted movement. Our Relaxed Tapered Fit Travel Trousers pair seamlessly with both structured blazers and boxy knit shirts.</p>',
    tags: ['Trousers', 'Layering'],
  },
  {
    slug: 'festive-kurta-guide',
    title: 'Festive Dressing with Breathable Linen Kurtas',
    publishedAt: '2026-09-10',
    author: 'Red Flame Editorial',
    image: 'https://redflame.in/cdn/shop/files/CORE-33324-27_1_2f283727-1ffb-407d-aea7-ff1bc2f40a31.jpg?v=1787304504',
    excerpt: 'Minimal mandarin collars and natural linen blends keep festive looks sharp and comfortable.',
    contentHtml: '<p>Choose breathable linen-cotton blends in earthy tones like olive, cream, and dark green for understated festive elegance.</p>',
    tags: ['Festive', 'Linen'],
  },
];

// Mock static pages (PDF Section 6.8)
export const MOCK_PAGES: Record<string, PageContent> = {
  'privacy-policy': {
    handle: 'privacy-policy',
    title: 'Privacy Policy',
    contentHtml: `<p>This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a purchase from Red Flame (redflame.in), operated by ${COMPANY_ADDRESS}.</p><h3>Information We Collect</h3><p>When you visit the Site, we collect order information including your name, billing address, shipping address, payment information, email address, and phone number to fulfill orders and communicate with you.</p>`,
  },
  'terms-of-service': {
    handle: 'terms-of-service',
    title: 'Terms of Service',
    contentHtml: `<p>Welcome to Red Flame (redflame.in). By accessing or purchasing from our site, you agree to be bound by these Terms of Service.</p><p>All prices are listed in INR (₹) inclusive of applicable taxes.</p>`,
  },
  'returns-policy': {
    handle: 'returns-policy',
    title: 'Return Policy',
    contentHtml: `<p>We offer easy returns and exchanges within 7 days of delivery for unused, unwashed items with original tags intact. You can initiate a request via our <a href="https://redflame.in/apps/return_prime" target="_blank" rel="noopener noreferrer">Return/Exchange portal</a>.</p>`,
  },
  'shipping-info': {
    handle: 'shipping-info',
    title: 'Shipping Info',
    contentHtml: `<p>We offer Free Shipping across India on all prepaid and COD orders. Orders are typically dispatched within 24–48 business hours and delivered in 3–7 working days.</p>`,
  },
  'payment-policy': {
    handle: 'payment-policy',
    title: 'Payment Policy',
    contentHtml: `<p>We accept Visa, Mastercard, RuPay, American Express, UPI (Google Pay, PhonePe, Paytm), Apple Pay, NetBanking, and Cash on Delivery (COD). Prepaid orders qualify for 5% off at checkout.</p>`,
  },
};
