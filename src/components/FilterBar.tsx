import type { SortKey } from '../api';
import Icon from './Icon';
import RefineChips, { type ActiveChip } from './RefineChips';
import SortSelect from './SortSelect';

interface FilterBarProps {
  totalCount: number;
  chips: ActiveChip[];
  sort: SortKey;
  onOpenDrawer: () => void;
  onRemoveChip: (key: string, value: string) => void;
  onClearAll: () => void;
  onSortChange: (next: SortKey) => void;
}

export default function FilterBar({
  totalCount,
  chips,
  sort,
  onOpenDrawer,
  onRemoveChip,
  onClearAll,
  onSortChange,
}: FilterBarProps) {
  return (
    <>
      <div className="rf-filter-bar page-width">
        <div className="rf-filter-bar__left">
          <button
            type="button"
            className="rf-filter-opener"
            onClick={onOpenDrawer}
          >
            <Icon name="filter" size={22} />
            <span>Filters</span>
          </button>
          <span className="usf-sr-summary">
            {totalCount} {totalCount === 1 ? 'product' : 'products'}
          </span>
        </div>

        <div className="rf-filter-bar__right">
          <SortSelect value={sort} onChange={onSortChange} />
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
