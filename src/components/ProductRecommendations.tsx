import { Link } from 'react-router-dom';
import type { Product } from '../data';
import ProductCard from './ProductCard';

interface ProductRecommendationsProps {
  products: Product[];
}

export default function ProductRecommendations({ products }: ProductRecommendationsProps) {
  if (!products.length) return null;

  return (
    <section className="product-recommendations page-width" aria-labelledby="recs-heading">
      <div className="product-recommendations__head">
        <h2 id="recs-heading" className="product-recommendations__title">
          You May Also Like
        </h2>
        <Link to="/collections/red-flame-new-arrivals" className="product-recommendations__link">
          Explore
        </Link>
      </div>
      <div className="product-recommendations__grid">
        {products.slice(0, 4).map((p) => (
          <ProductCard
            key={p.handle}
            product={p}
            mediaSize="portrait"
            showSecondaryImage
            showCompareAt
            showSavings
          />
        ))}
      </div>
    </section>
  );
}
