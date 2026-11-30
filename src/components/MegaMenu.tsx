import { Link } from 'react-router-dom';
import type { MenuItem } from '../data';

interface MegaMenuProps {
  item: MenuItem;
  onClose: () => void;
}

export default function MegaMenu({ item, onClose }: MegaMenuProps) {
  if (!item.children?.length) return null;

  return (
    <div className="rf-megamenu" role="region" aria-label={item.label}>
      <div className="page-width rf-megamenu__inner">
        <ul className="rf-megamenu__list">
          {item.children.map((child) =>
            child.external ? (
              <li key={child.label}>
                <a
                  href={child.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                >
                  {child.label}
                </a>
              </li>
            ) : (
              <li key={child.label}>
                <Link to={child.href} onClick={onClose}>
                  {child.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );
}
