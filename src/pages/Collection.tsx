import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { catalog, type FilterParams, type SortKey } from '../api';
import FilterBar from '../components/FilterBar';
import FilterDrawer from '../components/FilterDrawer';
import ProductGrid from '../components/ProductGrid';
import type { ActiveChip } from '../components/RefineChips';
import { SITE_URL, type CollectionInfo, type FacetGroup, type Product } from '../data';
import { useDocumentMeta } from '../hooks';

const FILTER_PARAM_KEYS: (keyof FilterParams)[] = [
  'availability',
  'size',
  'colour',
  'fit',
  'sleeve',
  'pattern',
  'productType',
];

export default function Collection() {
  const { handle = 'red-flame-shirts' } = useParams();
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [collection, setCollection] = useState<CollectionInfo>({
    handle,
    title: handle.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [facets, setFacets] = useState<FacetGroup[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [endCursor, setEndCursor] = useState<string | undefined>();

  const sort = (searchParams.get('sort') as SortKey) || 'best-selling';

  const filters: FilterParams = useMemo(() => {
    const f: FilterParams = {};
    FILTER_PARAM_KEYS.forEach((k) => {
      const vals = searchParams.getAll(`filter.v.${k}`);
      if (vals.length) (f[k] as string[]) = vals;
    });
    const pMin = searchParams.get('filter.v.price.gte');
    const pMax = searchParams.get('filter.v.price.lte');
    const tagParam = searchParams.get('uff_bsouiu_tags');
    if (pMin) f.priceMin = Number(pMin);
    if (pMax) f.priceMax = Number(pMax);
    if (tagParam) f.tag = tagParam;
    return f;
  }, [searchParams]);

  const chips: ActiveChip[] = useMemo(() => {
    const out: ActiveChip[] = [];
    FILTER_PARAM_KEYS.forEach((k) => {
      const vals = (filters[k] as string[] | undefined) || [];
      vals.forEach((v) => out.push({ key: k, value: v, label: `${k}: ${v}` }));
    });
    if (filters.priceMin !== undefined || filters.priceMax !== undefined) {
      out.push({
        key: 'price',
        value: 'range',
        label: `Price: ₹${filters.priceMin ?? 0} – ₹${filters.priceMax ?? '∞'}`,
      });
    }
    return out;
  }, [filters]);

  useEffect(() => {
    let active = true;
    catalog.getCollection(handle, { first: 20, filters, sort }).then((res) => {
      if (!active) return;
      setCollection(res.collection);
      setProducts(res.products);
      setFacets(res.facets);
      setTotalCount(res.pageInfo.totalCount);
      setHasMore(res.pageInfo.hasNextPage);
      setEndCursor(res.pageInfo.endCursor);
    });
    return () => {
      active = false;
    };
  }, [handle, filters, sort]);

  useDocumentMeta({
    title: `${collection.title} | Red Flame`,
    description: collection.description || `Shop ${collection.title} online at Red Flame.`,
    canonical: `${SITE_URL}/collections/${handle}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: collection.title,
          item: `${SITE_URL}/collections/${handle}`,
        },
      ],
    },
  });

  const handleLoadMore = useCallback(() => {
    if (!hasMore) return;
    catalog
      .getCollection(handle, { first: 20, after: endCursor, filters, sort })
      .then((res) => {
        setProducts((prev) => [...prev, ...res.products]);
        setHasMore(res.pageInfo.hasNextPage);
        setEndCursor(res.pageInfo.endCursor);
      });
  }, [handle, hasMore, endCursor, filters, sort]);

  const toggleFilter = (key: keyof FilterParams, value: string) => {
    const next = new URLSearchParams(searchParams);
    const paramKey = `filter.v.${key}`;
    const existing = next.getAll(paramKey);
    next.delete(paramKey);
    if (existing.includes(value)) {
      existing.filter((v) => v !== value).forEach((v) => next.append(paramKey, v));
    } else {
      [...existing, value].forEach((v) => next.append(paramKey, v));
    }
    setSearchParams(next, { replace: true });
  };

  const removeChip = (key: string, value: string) => {
    if (key === 'price') {
      handlePriceChange(undefined, undefined);
      return;
    }
    toggleFilter(key as keyof FilterParams, value);
  };

  const handlePriceChange = (min?: number, max?: number) => {
    const next = new URLSearchParams(searchParams);
    next.delete('filter.v.price.gte');
    next.delete('filter.v.price.lte');
    if (min !== undefined && !Number.isNaN(min)) next.set('filter.v.price.gte', String(min));
    if (max !== undefined && !Number.isNaN(max)) next.set('filter.v.price.lte', String(max));
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => {
    const next = new URLSearchParams();
    if (sort !== 'best-selling') next.set('sort', sort);
    setSearchParams(next, { replace: true });
  };

  const handleSortChange = (nextSort: SortKey) => {
    const next = new URLSearchParams(searchParams);
    if (nextSort === 'best-selling') next.delete('sort');
    else next.set('sort', nextSort);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="rf-collection-page">
      {collection.bannerImage && (
        <div className="rf-collection-banner">
          <img src={collection.bannerImage} alt={collection.title} />
        </div>
      )}

      <header className="rf-collection-header page-width">
        <h1 className="rf-collection-title">{collection.title}</h1>
        {collection.subCategories && collection.subCategories.length > 0 && (
          <nav className="rf-subcats" aria-label="Sub-categories">
            {collection.subCategories.map((sc) => {
              const isActive = pathname === sc.href;
              return (
                <Link
                  key={sc.label}
                  to={sc.href}
                  className={`catg-tile${isActive ? ' is-active' : ''}`}
                >
                  {sc.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <FilterBar
        shownCount={products.length}
        totalCount={totalCount}
        chips={chips}
        filters={filters}
        sort={sort}
        onToggleAvailability={(val) => toggleFilter('availability', val)}
        onPriceChange={handlePriceChange}
        onOpenDrawer={() => setDrawerOpen(true)}
        onRemoveChip={removeChip}
        onClearAll={clearAll}
        onSortChange={handleSortChange}
      />

      <FilterDrawer
        open={drawerOpen}
        facets={facets}
        filters={filters}
        onToggle={toggleFilter}
        onClearAll={clearAll}
        onClose={() => setDrawerOpen(false)}
      />

      <ProductGrid
        products={products}
        hasMore={hasMore}
        onLoadMore={handleLoadMore}
        showSecondaryImage={false}
        showCompareAt
        showSavings
      />
    </div>
  );
}
