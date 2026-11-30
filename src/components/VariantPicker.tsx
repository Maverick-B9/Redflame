import type { ProductVariant } from '../data';
import Icon from './Icon';

interface VariantPickerProps {
  variants: ProductVariant[];
  selectedSize: string;
  onSelect: (size: string) => void;
  onOpenSizeChart: () => void;
}

export default function VariantPicker({
  variants,
  selectedSize,
  onSelect,
  onOpenSizeChart,
}: VariantPickerProps) {
  if (!variants.length) return null;

  return (
    <fieldset className="rf-variant-picker">
      <div className="rf-variant-picker__head">
        <legend className="rf-variant-picker__legend">Size</legend>
        <button
          type="button"
          className="rf-size-chart-trigger"
          onClick={onOpenSizeChart}
        >
          <Icon name="ruler" size={14} />
          <span>Size Chart</span>
        </button>
      </div>

      <div className="rf-variant-picker__grid" role="radiogroup" aria-label="Size">
        {variants.map((v) => {
          const isSelected = v.title === selectedSize;
          const isSoldOut = !v.availableForSale;
          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-disabled={isSoldOut || undefined}
              title={isSoldOut ? 'Sold out' : v.title}
              disabled={isSoldOut}
              className={`rf-size-btn${isSelected ? ' is-selected' : ''}${isSoldOut ? ' is-soldout' : ''}`}
              onClick={() => !isSoldOut && onSelect(v.title)}
            >
              {v.title}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
