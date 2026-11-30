import { Fragment } from 'react';
import { Link } from 'react-router-dom';

export interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  className?: string;
}

export default function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  if (!items.length) return null;

  return (
    <nav className={`rf-breadcrumb ${className}`.trim()} aria-label="Breadcrumb">
      {items.map((item, idx) => (
        <Fragment key={item.label + idx}>
          {idx > 0 && <span className="rf-breadcrumb__sep" aria-hidden="true">—</span>}
          {item.href && idx < items.length - 1 ? (
            <Link to={item.href}>{item.label}</Link>
          ) : (
            <span aria-current={idx === items.length - 1 ? 'page' : undefined}>
              {item.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
