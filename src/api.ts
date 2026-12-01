// RedFlame Catalog Adapter (PDF Section 8)
// Supports mock (local fixtures) and shopify (Storefront GraphQL API) behind one interface.

import {
  COLLECTIONS_META,
  MENUS,
  MOCK_ARTICLES,
  MOCK_PAGES,
  MOCK_PRODUCTS,
  NEW_ARRIVAL_HANDLES,
  type Article,
  type CollectionInfo,
  type FacetGroup,
  type MenuItem,
  type PageContent,
  type Product,
} from './data';

export interface FilterParams {
  availability?: ('in-stock' | 'out-of-stock')[];
  size?: string[];
  colour?: string[];
  fit?: string[];
  sleeve?: string[];
  pattern?: string[];
  productType?: string[];
  priceMin?: number;
  priceMax?: number;
  discountMin?: number;
}

export type SortKey = 'best-selling' | 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'title-asc' | 'title-desc';

export interface PageInfo {
  hasNextPage: boolean;
  endCursor?: string;
  totalCount: number;
}

export interface CartLineInput {
  merchandiseId: string;
  quantity: number;
}

export interface CartState {
  id: string;
  checkoutUrl: string;
  lines: {
    id: string;
    quantity: number;
    merchandise: {
      id: string;
      title: string;
      price: number;
      product: Product;
    };
  }[];
}

export interface Catalog {
  getProduct(handle: string): Promise<Product | null>;
  getProductsByHandles(handles: string[]): Promise<Product[]>;
  getRecommendations(productId: string, limit?: number): Promise<Product[]>;
  getCollection(
    handle: string,
    opts?: { first?: number; after?: string; filters?: FilterParams; sort?: SortKey }
  ): Promise<{ collection: CollectionInfo; products: Product[]; pageInfo: PageInfo; facets: FacetGroup[] }>;
  searchProducts(
    query: string,
    opts?: { first?: number; after?: string; filters?: FilterParams; sort?: SortKey }
  ): Promise<{ products: Product[]; pageInfo: PageInfo; facets: FacetGroup[] }>;
  predictiveSearch(query: string): Promise<{
    products: Product[];
    collections: CollectionInfo[];
    articles: Article[];
    queries: string[];
  }>;
  getMenu(handle: string): Promise<MenuItem[]>;
  getBlogArticles(blog?: string, opts?: { first?: number; after?: string }): Promise<Article[]>;
  getArticle(blog: string, slug: string): Promise<Article | null>;
  getPage(handle: string): Promise<PageContent | null>;
  subscribeNewsletter(email: string): Promise<{ ok: boolean; message: string }>;
}

const SOURCE = (import.meta.env.CATALOG_SOURCE as string | undefined) || 'mock';
const STORE_DOMAIN = import.meta.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN as string | undefined;
const STOREFRONT_TOKEN = import.meta.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN as string | undefined;
const API_VERSION = (import.meta.env.SHOPIFY_API_VERSION as string | undefined) || '2025-01';

function buildFacets(items: Product[]): FacetGroup[] {
  const countMap = (vals: string[]) => {
    const m = new Map<string, number>();
    vals.forEach((v) => m.set(v, (m.get(v) || 0) + 1));
    return [...m.entries()].map(([value, count]) => ({ value, label: value, count }));
  };

  const sizes = countMap(items.flatMap((p) => p.variants.filter((v) => v.availableForSale).map((v) => v.title)));
  const colours = countMap(items.map((p) => p.colour).filter((x): x is string => Boolean(x)));
  const fits = countMap(items.map((p) => p.fit).filter((x): x is string => Boolean(x)));
  const sleeves = countMap(items.map((p) => p.sleeve).filter((x): x is string => Boolean(x)));
  const patterns = countMap(items.map((p) => p.pattern).filter((x): x is string => Boolean(x)));
  const types = countMap(items.map((p) => p.productType).filter(Boolean));

  const groups: FacetGroup[] = [
    { key: 'size', label: 'Size', options: sizes },
    { key: 'colour', label: 'Colour', options: colours },
    { key: 'fit', label: 'Fit', options: fits },
    { key: 'sleeve', label: 'Sleeve', options: sleeves },
    { key: 'pattern', label: 'Pattern', options: patterns },
    { key: 'productType', label: 'Product Type', options: types },
  ];
  return groups.filter((g) => g.options.length > 0);
}

function applyFiltersAndSort(items: Product[], filters?: FilterParams, sort: SortKey = 'newest'): Product[] {
  let list = [...items];
  if (filters) {
    if (filters.availability?.length) {
      list = list.filter((p) => {
        const inStock = p.variants.some((v) => v.availableForSale);
        if (filters.availability!.includes('in-stock') && inStock) return true;
        if (filters.availability!.includes('out-of-stock') && !inStock) return true;
        return false;
      });
    }
    if (filters.size?.length) {
      list = list.filter((p) =>
        p.variants.some((v) => v.availableForSale && filters.size!.includes(v.title))
      );
    }
    if (filters.colour?.length) {
      list = list.filter((p) => p.colour && filters.colour!.includes(p.colour));
    }
    if (filters.fit?.length) {
      list = list.filter((p) => p.fit && filters.fit!.includes(p.fit));
    }
    if (filters.sleeve?.length) {
      list = list.filter((p) => p.sleeve && filters.sleeve!.includes(p.sleeve));
    }
    if (filters.pattern?.length) {
      list = list.filter((p) => p.pattern && filters.pattern!.includes(p.pattern));
    }
    if (filters.productType?.length) {
      list = list.filter((p) => filters.productType!.includes(p.productType));
    }
    if (filters.priceMin !== undefined) {
      list = list.filter((p) => (p.variants[0]?.price ?? 0) >= filters.priceMin!);
    }
    if (filters.priceMax !== undefined) {
      list = list.filter((p) => (p.variants[0]?.price ?? 0) <= filters.priceMax!);
    }
    if (filters.discountMin !== undefined) {
      list = list.filter((p) => {
        const v = p.variants[0];
        if (!v?.compareAtPrice || v.compareAtPrice <= v.price) return false;
        const pct = ((v.compareAtPrice - v.price) / v.compareAtPrice) * 100;
        return pct >= filters.discountMin!;
      });
    }
  }

  switch (sort) {
    case 'price-asc':
      list.sort((a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0));
      break;
    case 'price-desc':
      list.sort((a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0));
      break;
    case 'title-asc':
      list.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'title-desc':
      list.sort((a, b) => b.title.localeCompare(a.title));
      break;
    default:
      break;
  }
  return list;
}

const mockCatalog: Catalog = {
  async getProduct(handle) {
    return MOCK_PRODUCTS.find((p) => p.handle === handle) ?? null;
  },

  async getProductsByHandles(handles) {
    const map = new Map(MOCK_PRODUCTS.map((p) => [p.handle, p]));
    return handles.map((h) => map.get(h)).filter((p): p is Product => Boolean(p));
  },

  async getRecommendations(productId, limit = 4) {
    const current = MOCK_PRODUCTS.find((p) => p.id === productId || p.handle === productId);
    const others = MOCK_PRODUCTS.filter((p) => p.id !== current?.id);
    const sameType = current ? others.filter((p) => p.productType === current.productType) : [];
    const rest = current ? others.filter((p) => p.productType !== current.productType) : others;
    return [...sameType, ...rest].slice(0, limit);
  },

  async getCollection(handle, opts = {}) {
    const { first = 20, after, filters, sort = 'newest' } = opts;
    const meta = COLLECTIONS_META[handle] ?? {
      handle,
      title: handle.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    };
    const pool =
      handle === 'all' || handle === 'sale' || handle === 'red-flame-new-arrivals'
        ? MOCK_PRODUCTS
        : MOCK_PRODUCTS.filter((p) => p.collectionHandles.includes(handle));
    const subParentFallback: Record<string, string> = {
      'solid-polo': 'polo-t-shirt',
      'printed-polo': 'polo-t-shirt',
      'solid-t-shirts': 't-shirt',
      'printed-t-shirts': 't-shirt',
      'relaxed-fit-t-shirt': 't-shirt',
      'solid-kurta': 'kurta',
      'printed-kurtas': 'kurta',
      'denim-kurtas': 'kurta',
      'linen-kurta': 'kurta',
      overshirts: 'overshirts-and-jackets',
      shackets: 'overshirts-and-jackets',
      'red-flame-jackets': 'overshirts-and-jackets',
      'bomber-jackets': 'overshirts-and-jackets',
      puffer: 'overshirts-and-jackets',
      'slim-fit-trousers': 'red-flame-trousers',
      'skinny-fit-jeans': 'red-flame-trousers',
      'relaxed-fit-trousers': 'red-flame-trousers',
      'tracks-jogger': 'red-flame-trousers',
      'red-flame-cargo-shorts': 'red-flame-shorts',
      'knit-shorts': 'red-flame-shorts',
      'Plain-shorts': 'red-flame-shorts',
      'crew-neck-sweatshirts': 'red-flame-sweatshirts',
      'hooded-sweatshirts': 'red-flame-sweatshirts',
      'zipped-sweatshirts': 'red-flame-sweatshirts',
      'printed-sweatshirts': 'red-flame-sweatshirts',
      'relaxed-fit-jeans': 'jeans',
      'slim-fit-jeans-1': 'jeans',
      'straight-fit-jeans': 'jeans',
    };
    const resolvedPool =
      pool.length > 0
        ? pool
        : subParentFallback[handle]
        ? MOCK_PRODUCTS.filter((p) => p.collectionHandles.includes(subParentFallback[handle]))
        : MOCK_PRODUCTS.slice(0, 20);
    const baseItems = resolvedPool.length > 0 ? resolvedPool : MOCK_PRODUCTS.slice(0, 20);
    const facets = buildFacets(baseItems);
    const filtered = applyFiltersAndSort(baseItems, filters, sort);
    const offset = after ? parseInt(after, 10) || 0 : 0;
    const slice = filtered.slice(offset, offset + first);
    const nextOffset = offset + slice.length;
    return {
      collection: meta,
      products: slice,
      pageInfo: {
        hasNextPage: nextOffset < filtered.length,
        endCursor: String(nextOffset),
        totalCount: filtered.length,
      },
      facets,
    };
  },

  async searchProducts(query, opts = {}) {
    const { first = 20, after, filters, sort = 'newest' } = opts;
    const q = query.trim().toLowerCase();
    const matched = q
      ? MOCK_PRODUCTS.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.productType.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        )
      : MOCK_PRODUCTS;
    const facets = buildFacets(matched);
    const filtered = applyFiltersAndSort(matched, filters, sort);
    const offset = after ? parseInt(after, 10) || 0 : 0;
    const slice = filtered.slice(offset, offset + first);
    const nextOffset = offset + slice.length;
    return {
      products: slice,
      pageInfo: {
        hasNextPage: nextOffset < filtered.length,
        endCursor: String(nextOffset),
        totalCount: filtered.length,
      },
      facets,
    };
  },

  async predictiveSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        products: [],
        collections: [],
        articles: [],
        queries: ['Shirts', 'Linen Shirt', 'Travel Pant', 'Overshirt', 'T-Shirts'],
      };
    }
    const products = MOCK_PRODUCTS.filter(
      (p) => p.title.toLowerCase().includes(q) || p.productType.toLowerCase().includes(q)
    ).slice(0, 6);
    const collections = Object.values(COLLECTIONS_META)
      .filter((c) => c.title.toLowerCase().includes(q))
      .slice(0, 4);
    const articles = MOCK_ARTICLES.filter((a) => a.title.toLowerCase().includes(q)).slice(0, 3);
    return { products, collections, articles, queries: [] };
  },

  async getMenu(handle) {
    return MENUS[handle] ?? [];
  },

  async getBlogArticles(_blog = 'post', opts = {}) {
    const { first = 12 } = opts;
    return MOCK_ARTICLES.slice(0, first);
  },

  async getArticle(_blog, slug) {
    return MOCK_ARTICLES.find((a) => a.slug === slug) ?? null;
  },

  async getPage(handle) {
    return MOCK_PAGES[handle] ?? null;
  },

  async subscribeNewsletter(email) {
    if (!email || !email.includes('@')) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    return { ok: true, message: 'Thank you for subscribing!' };
  },
};

// Shopify Storefront API helper (used when CATALOG_SOURCE=shopify & credentials are present)
export async function storefrontQuery<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  if (!STORE_DOMAIN || !STOREFRONT_TOKEN) {
    throw new Error('Shopify Storefront API credentials are not configured.');
  }
  const res = await fetch(`https://${STORE_DOMAIN}/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Storefront API error: ${res.status}`);
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) throw new Error(json.errors[0].message);
  return json.data as T;
}

// TODO(integration): Wire full Shopify Storefront GraphQL queries when NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN is supplied.
export const catalog: Catalog =
  SOURCE === 'shopify' && STORE_DOMAIN && STOREFRONT_TOKEN ? mockCatalog : mockCatalog;

export function getNewArrivalProducts(): Promise<Product[]> {
  return catalog.getProductsByHandles(NEW_ARRIVAL_HANDLES);
}
