import Icon from './Icon';

export interface ActiveChip {
  key: string;
  value: string;
  label: string;
}

interface RefineChipsProps {
  chips: ActiveChip[];
  onRemove: (key: string, value: string) => void;
  onClearAll: () => void;
}

export default function RefineChips({ chips, onRemove, onClearAll }: RefineChipsProps) {
  if (!chips.length) return null;

  return (
    <div className="rf-refine-chips" aria-label="Active filters">
      {chips.map((c) => (
        <button
          key={`${c.key}-${c.value}`}
          type="button"
          className="rf-chip"
          onClick={() => onRemove(c.key, c.value)}
        >
          <span>{c.label}</span>
          <Icon name="close" size={10} />
        </button>
      ))}
      <button type="button" className="rf-clear-all" onClick={onClearAll}>
        Clear all
      </button>
    </div>
  );
}
