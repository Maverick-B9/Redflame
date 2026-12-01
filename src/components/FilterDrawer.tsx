import { useEffect, useState } from 'react';
import type { FilterParams } from '../api';
import type { FacetGroup } from '../data';
import Icon from './Icon';

interface FilterDrawerProps {
  open: boolean;
  facets: FacetGroup[];
  filters: FilterParams;
  onToggle: (key: keyof FilterParams, value: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export default function FilterDrawer({
  open,
  facets,
  filters,
  onToggle,
  onClearAll,
  onClose,
}: FilterDrawerProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    productType: true,
    size: true,
    colour: true,
    fit: true,
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={`rf-filter-overlay${open ? ' is-open' : ''}`}
        onClick={onClose}
        role="presentation"
      />
      <aside
        className={`rf-filter-drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Filter products"
        aria-hidden={!open}
      >
        <div className="rf-filter-drawer__head">
          <h2>Filters</h2>
          <button
            type="button"
            className="rf-icon-btn"
            aria-label="Close filters"
            onClick={onClose}
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="rf-filter-drawer__body">
          {facets.map((group) => {
            const isOpen = expanded[group.key] ?? false;
            const selected = (filters[group.key as keyof FilterParams] as string[] | undefined) || [];
            return (
              <div key={group.key} className="rf-facet">
                <button
                  type="button"
                  className="rf-facet__title"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setExpanded((prev) => ({ ...prev, [group.key]: !isOpen }))
                  }
                >
                  <span>{group.label}</span>
                  <Icon
                    name="caret-down"
                    size={14}
                    className={`rf-facet__chev${isOpen ? ' is-open' : ''}`}
                  />
                </button>
                {isOpen && (
                  <ul className="rf-facet__options">
                    {group.options.map((opt) => {
                      const active = selected.includes(opt.value);
                      return (
                        <li key={opt.value}>
                          <button
                            type="button"
                            className={`rf-facet__opt${active ? ' is-selected' : ''}`}
                            aria-pressed={active}
                            onClick={() =>
                              onToggle(group.key as keyof FilterParams, opt.value)
                            }
                          >
                            <span className="rf-facet__check">
                              {active && <Icon name="tick" size={11} />}
                            </span>
                            <span className="rf-facet__label">{opt.label}</span>
                            <span className="rf-facet__count">({opt.count})</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <div className="rf-filter-drawer__foot">
          <button
            type="button"
            className="rf-btn rf-btn--secondary"
            onClick={onClearAll}
          >
            Clear all
          </button>
          <button
            type="button"
            className="rf-btn rf-btn--primary"
            onClick={onClose}
          >
            View results
          </button>
        </div>
      </aside>
    </>
  );
}
