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
  showBadge?: boolean;
  showSwatches?: boolean;
  wishlistPlacement?: 'image' | 'title';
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
  showBadge = true,
  showSwatches = false,
  wishlistPlacement = 'image',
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
  const swatches = product.colourSwatches || [];

  const wishBtn = (
    <button
      type="button"
      className={`${wishlistPlacement === 'title' ? 'rf-card__wish-inline' : 'rf-card__wish'}${wished ? ' is-wished' : ''}`}
      aria-label={wished ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
      aria-pressed={wished}
      onClick={() => toggle(product.handle)}
    >
      <Icon name="heart" size={18} fill={wished ? 'currentColor' : 'none'} />
    </button>
  );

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
        {showBadge && <Badge tags={product.tags} />}
        {wishlistPlacement === 'image' && wishBtn}
      </div>

      <div className="rf-card__info">
        {showVendor && <div className="rf-card__vendor">{product.vendor}</div>}
        <div className="rf-card__title-row">
          <h3 className="card__heading">
            <Link to={to} className="rf-card__title">
              {product.title}
            </Link>
          </h3>
          {wishlistPlacement === 'title' && wishBtn}
        </div>
        <Price
          price={price}
          compareAtPrice={compareAt}
          showCompareAt={showCompareAt}
          showSavings={showSavings}
        />
        {showSwatches && swatches.length > 0 && (
          <div className="rf-card__swatches" aria-label="Available colours">
            {swatches.slice(0, 5).map((sw, idx) => (
              <span
                key={sw.name + idx}
                title={sw.name}
                className={`rf-card__swatch${idx === swatches.length - 1 ? ' is-active' : ''}`}
                style={{ backgroundColor: sw.hex }}
              />
            ))}
            {swatches.length > 5 && (
              <span className="rf-card__swatch-more">+{swatches.length - 5}</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
