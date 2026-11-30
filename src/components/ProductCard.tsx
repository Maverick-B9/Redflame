import { Link } from 'react-router-dom';
import type { Product } from '../data';
import { useWishlist } from '../wishlist';
import Badge from './Badge';
import Icon from './Icon';
import Img from './Img';
import Price from './Price';

interface ProductCardProps {
  product: Product;
  mediaSize?: 'portrait' | 'square' | 'landscape';
  showSecondaryImage?: boolean;
  showVendor?: boolean;
  showDesc?: boolean;
  showSku?: boolean;
  showCompareAt?: boolean;
  showSavings?: boolean;
  sectionId?: string;
  priority?: boolean;
}

export default function ProductCard({
  product,
  mediaSize = 'portrait',
  showSecondaryImage = false,
  showVendor = false,
  showCompareAt = true,
  showSavings = false,
  priority = false,
}: ProductCardProps) {
  const { has, toggle } = useWishlist();
  const wished = has(product.handle);
  const firstVariant = product.variants[0];
  const price = firstVariant?.price ?? 0;
  const compareAt = firstVariant?.compareAtPrice;
  const primaryImg = product.images[0];
  const secondaryImg = showSecondaryImage ? product.images[1] : undefined;
  const to = `/products/${product.handle}`;

  return (
    <article className="card-wrapper rf-card">
      <div className={`rf-card__media rf-card__media--${mediaSize}`}>
        <Link to={to} className="rf-card__img-link" aria-label={product.title}>
          {primaryImg && (
            <Img
              src={primaryImg.url}
              alt={primaryImg.alt || product.title}
              width={primaryImg.width}
              height={primaryImg.height}
              loading={priority ? 'eager' : 'lazy'}
              className="rf-card__img rf-card__img--primary"
            />
          )}
          {secondaryImg && (
            <Img
              src={secondaryImg.url}
              alt={secondaryImg.alt || product.title}
              width={secondaryImg.width}
              height={secondaryImg.height}
              loading="lazy"
              className="rf-card__img rf-card__img--secondary"
            />
          )}
        </Link>
        <Badge tags={product.tags} />
        <button
          type="button"
          className={`rf-card__wish${wished ? ' is-wished' : ''}`}
          aria-label={wished ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
          aria-pressed={wished}
          onClick={() => toggle(product.handle)}
        >
          <Icon name="heart" size={18} fill={wished ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="rf-card__info">
        {showVendor && <div className="rf-card__vendor">{product.vendor}</div>}
        <h3 className="card__heading">
          <Link to={to} className="rf-card__title">
            {product.title}
          </Link>
        </h3>
        <Price
          price={price}
          compareAtPrice={compareAt}
          showCompareAt={showCompareAt}
          showSavings={showSavings}
        />
      </div>
    </article>
  );
}
