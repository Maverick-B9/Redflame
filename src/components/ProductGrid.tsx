import { useEffect, useRef } from 'react';
import type { Product } from '../data';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  hasMore?: boolean;
  onLoadMore?: () => void;
  showSecondaryImage?: boolean;
  showCompareAt?: boolean;
  showSavings?: boolean;
}

export default function ProductGrid({
  products,
  hasMore = false,
  onLoadMore,
  showSecondaryImage = false,
  showCompareAt = true,
  showSavings = true,
}: ProductGridProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMore || !onLoadMore || !sentinelRef.current) return;
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          onLoadMore();
        }
      },
      { rootMargin: '200px' }
    );
    io.observe(sentinelRef.current);
    return () => io.disconnect();
  }, [hasMore, onLoadMore]);

  if (!products.length) {
    return (
      <div className="rf-grid-empty page-width">
        <p>No products match the selected filters.</p>
      </div>
    );
  }

  return (
    <div className="rf-collection-grid-wrap">
      <div className="rf-collection-grid">
        {products.map((p, idx) => (
          <ProductCard
            key={p.handle}
            product={p}
            mediaSize="portrait"
            showSecondaryImage={showSecondaryImage}
            showCompareAt={showCompareAt}
            showSavings={showSavings}
            showSwatches
            priority={idx < 4}
          />
        ))}
      </div>

      {hasMore && (
        <div ref={sentinelRef} className="rf-load-more">
          <button
            type="button"
            className="rf-btn rf-btn--secondary"
            onClick={onLoadMore}
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
