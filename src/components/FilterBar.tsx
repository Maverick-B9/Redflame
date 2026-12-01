import { useEffect, useRef, useState } from 'react';
import type { FilterParams, SortKey } from '../api';
import Icon from './Icon';
import RefineChips, { type ActiveChip } from './RefineChips';
import SortSelect from './SortSelect';

interface FilterBarProps {
  shownCount: number;
  totalCount: number;
  chips: ActiveChip[];
  filters: FilterParams;
  sort: SortKey;
  onToggleAvailability: (val: 'in-stock' | 'out-of-stock') => void;
  onPriceChange: (min?: number, max?: number) => void;
  onOpenDrawer: () => void;
  onRemoveChip: (key: string, value: string) => void;
  onClearAll: () => void;
  onSortChange: (next: SortKey) => void;
}

export default function FilterBar({
  shownCount,
  totalCount,
  chips,
  filters,
  sort,
  onToggleAvailability,
  onPriceChange,
  onOpenDrawer,
  onRemoveChip,
  onClearAll,
  onSortChange,
}: FilterBarProps) {
  const [openMenu, setOpenMenu] = useState<'availability' | 'price' | null>(null);
  const [minInput, setMinInput] = useState(filters.priceMin ? String(filters.priceMin) : '');
  const [maxInput, setMaxInput] = useState(filters.priceMax ? String(filters.priceMax) : '');
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMinInput(filters.priceMin !== undefined ? String(filters.priceMin) : '');
    setMaxInput(filters.priceMax !== undefined ? String(filters.priceMax) : '');
  }, [filters.priceMin, filters.priceMax]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const avail = filters.availability || [];

  return (
    <>
      <div className="rf-filter-bar-outer page-width" ref={barRef}>
        <div className="rf-filter-bar">
          {/* Cell 1: Availability */}
          <div className="rf-filter-cell">
            <button
              type="button"
              className="rf-filter-cell__btn"
              aria-expanded={openMenu === 'availability'}
              onClick={() => setOpenMenu(openMenu === 'availability' ? null : 'availability')}
            >
              <span>Availability</span>
              <Icon name="filter" size={14} />
            </button>

            {openMenu === 'availability' && (
              <div className="rf-filter-popover" role="region" aria-label="Availability filter">
                <label className="rf-filter-popover__check">
                  <input
                    type="checkbox"
                    checked={avail.includes('in-stock')}
                    onChange={() => onToggleAvailability('in-stock')}
                  />
                  <span>In stock</span>
                </label>
                <label className="rf-filter-popover__check">
                  <input
                    type="checkbox"
                    checked={avail.includes('out-of-stock')}
                    onChange={() => onToggleAvailability('out-of-stock')}
                  />
                  <span>Out of stock</span>
                </label>
              </div>
            )}
          </div>

          {/* Cell 2: Price */}
          <div className="rf-filter-cell">
            <button
              type="button"
              className="rf-filter-cell__btn"
              aria-expanded={openMenu === 'price'}
              onClick={() => setOpenMenu(openMenu === 'price' ? null : 'price')}
            >
              <span>Price</span>
              <Icon name="caret-down" size={12} />
            </button>

            {openMenu === 'price' && (
              <div className="rf-filter-popover rf-filter-popover--price" role="region" aria-label="Price filter">
                <div className="rf-price-inputs">
                  <label>
                    <span>₹</span>
                    <input
                      type="number"
                      placeholder="From"
                      value={minInput}
                      onChange={(e) => setMinInput(e.target.value)}
                    />
                  </label>
                  <span>–</span>
                  <label>
                    <span>₹</span>
                    <input
                      type="number"
                      placeholder="To"
                      value={maxInput}
                      onChange={(e) => setMaxInput(e.target.value)}
                    />
                  </label>
                </div>
                <div className="rf-price-actions">
                  <button
                    type="button"
                    className="rf-clear-all"
                    onClick={() => {
                      setMinInput('');
                      setMaxInput('');
                      onPriceChange(undefined, undefined);
                      setOpenMenu(null);
                    }}
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    className="rf-btn rf-btn--primary rf-price-apply"
                    onClick={() => {
                      const min = minInput ? Number(minInput) : undefined;
                      const max = maxInput ? Number(maxInput) : undefined;
                      onPriceChange(min, max);
                      setOpenMenu(null);
                    }}
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Cell 3: Showing X of Y products */}
          <div className="rf-filter-cell rf-filter-cell--summary">
            <span className="usf-sr-summary">
              Showing {shownCount} of {totalCount} products
            </span>
          </div>

          {/* Cell 4: Sort */}
          <div className="rf-filter-cell rf-filter-cell--sort">
            <SortSelect value={sort} onChange={onSortChange} />
            <Icon name="filter" size={14} className="rf-filter-cell__sort-icon" />
          </div>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="page-width rf-filter-chips-row">
          <RefineChips chips={chips} onRemove={onRemoveChip} onClearAll={onClearAll} />
        </div>
      )}

      {/* Mobile fixed bottom Filter + Sort bar (<=767px) */}
      <div className="rf-mobile-filter-bar">
        <button
          type="button"
          className="rf-mobile-filter-bar__btn"
          onClick={onOpenDrawer}
        >
          <Icon name="filter" size={15} />
          <span>Filter</span>
        </button>
        <div className="rf-mobile-filter-bar__divider" />
        <div className="rf-mobile-filter-bar__sort">
          <SortSelect value={sort} onChange={onSortChange} />
        </div>
      </div>
    </>
  );
}
