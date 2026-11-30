import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { catalog } from '../api';
import ProductGrid from '../components/ProductGrid';
import { SITE_URL, type Product } from '../data';
import { useDocumentMeta } from '../hooks';

export default function Search() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let active = true;
    catalog.searchProducts(q, { first: 20 }).then((res) => {
      if (!active) return;
      setProducts(res.products);
      setTotal(res.pageInfo.totalCount);
    });
    return () => {
      active = false;
    };
  }, [q]);

  useDocumentMeta({
    title: q ? `Search: ${q} | Red Flame` : 'Search | Red Flame',
    canonical: `${SITE_URL}/search`,
  });

  return (
    <div className="rf-search-page">
      <h1 className="rf-search-page__title">
        {q ? `Search results for "${q}" (${total})` : 'Search'}
      </h1>
      <div className="rf-search-page__grid">
        <ProductGrid products={products} showCompareAt showSavings />
      </div>
    </div>
  );
}
