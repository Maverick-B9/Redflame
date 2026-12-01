import type { SortKey } from '../api';

interface SortSelectProps {
  value: SortKey;
  onChange: (next: SortKey) => void;
}

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'best-selling', label: 'Best selling' },
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'title-asc', label: 'Alphabetically: A-Z' },
  { value: 'title-desc', label: 'Alphabetically: Z-A' },
];

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className="rf-sort">
      <span className="sr-only">Sort by</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortKey)}
        className="rf-sort__select"
        aria-label="Sort products"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
