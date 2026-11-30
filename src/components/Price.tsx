import { discount, inr } from '../data';

interface PriceProps {
  price: number;
  compareAtPrice?: number;
  showCompareAt?: boolean;
  showSavings?: boolean;
  className?: string;
}

export default function Price({
  price,
  compareAtPrice,
  showCompareAt = true,
  showSavings = false,
  className = '',
}: PriceProps) {
  const pct = discount(price, compareAtPrice);
  const hasCompare = showCompareAt && compareAtPrice && compareAtPrice > price;

  return (
    <div className={`price ${className}`.trim()}>
      <span className="price-item price-item--regular">{inr(price)}</span>
      {hasCompare && (
        <s className="price-item price-item--compare">{inr(compareAtPrice)}</s>
      )}
      {showSavings && pct > 0 && (
        <span className="usf-price-savings custom-sale">{pct}% OFF</span>
      )}
    </div>
  );
}
