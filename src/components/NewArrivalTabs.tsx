import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data';
import ProductCard from './ProductCard';

interface NewArrivalTabsProps {
  products: Product[];
}

export default function NewArrivalTabs({ products }: NewArrivalTabsProps) {
  const [selectedType, setSelectedType] = useState('All');

  const types = useMemo(() => {
    const distinct = Array.from(new Set(products.map((p) => p.productType).filter(Boolean)));
    return distinct.length > 1 ? ['All', ...distinct] : [];
  }, [products]);

  const showTabs = types.length > 1;
  const visible = useMemo(() => {
    if (!showTabs || selectedType === 'All') return products;
    return products.filter((p) => p.productType === selectedType);
  }, [products, selectedType, showTabs]);

  return (
    <section className="popular-products page-width" aria-labelledby="new-arrival-heading">
      <div className="popular-products__head">
        <h2 id="new-arrival-heading" className="popular-products__title">
          New Arrival
        </h2>
        {!showTabs && (
          <Link to="/collections/red-flame-new-arrivals" className="popular-products__view-all">
            View All
          </Link>
        )}
      </div>

      {showTabs && (
        <ul className="home-pr-tabs" role="tablist" aria-label="Filter New Arrivals by type">
          {types.map((t) => (
            <li key={t}>
              <button
                type="button"
                role="tab"
                aria-selected={selectedType === t}
                className={`home-pr-tabs__btn${selectedType === t ? ' is-active' : ''}`}
                onClick={() => setSelectedType(t)}
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="rf-home-grid">
        {visible.map((product, idx) => (
          <ProductCard
            key={product.handle}
            product={product}
            mediaSize="portrait"
            showSecondaryImage={false}
            showVendor={false}
            showCompareAt={false}
            showSavings={false}
            showBadge={false}
            showSwatches
            wishlistPlacement="title"
            priority={idx < 4}
          />
        ))}
      </div>
    </section>
  );
}
