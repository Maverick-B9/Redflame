import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { MenuItem } from '../data';
import Icon from './Icon';

interface MobileMenuProps {
  open: boolean;
  items: MenuItem[];
  onClose: () => void;
}

export default function MobileMenu({ open, items, onClose }: MobileMenuProps) {
  const [activeSubmenu, setActiveSubmenu] = useState<MenuItem | null>(null);

  useEffect(() => {
    if (!open) {
      setActiveSubmenu(null);
      return;
    }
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

  if (!open) return null;

  return (
    <div className="rf-drawer-backdrop" onClick={onClose} role="presentation">
      <nav
        className="rf-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rf-mobile-drawer__head">
          {activeSubmenu ? (
            <button
              type="button"
              className="rf-mobile-drawer__back"
              onClick={() => setActiveSubmenu(null)}
            >
              <Icon name="caret-left" size={16} />
              <span>{activeSubmenu.label}</span>
            </button>
          ) : (
            <span className="rf-mobile-drawer__title">Menu</span>
          )}
          <button
            type="button"
            className="rf-icon-btn"
            aria-label="Close menu"
            onClick={onClose}
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <ul className="rf-mobile-drawer__list">
          {!activeSubmenu
            ? items.map((item) => (
                <li key={item.label} className="rf-mobile-drawer__item">
                  {item.children?.length ? (
                    <button
                      type="button"
                      className="rf-mobile-drawer__link"
                      onClick={() => setActiveSubmenu(item)}
                    >
                      <span>{item.label}</span>
                      <Icon name="caret-right" size={14} />
                    </button>
                  ) : item.external ? (
                    <a
                      href={item.href}
                      className="rf-mobile-drawer__link"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                    >
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      className="rf-mobile-drawer__link"
                      onClick={onClose}
                    >
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              ))
            : activeSubmenu.children?.map((sub) => (
                <li key={sub.label} className="rf-mobile-drawer__item">
                  {sub.external ? (
                    <a
                      href={sub.href}
                      className="rf-mobile-drawer__link"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                    >
                      <span>{sub.label}</span>
                    </a>
                  ) : (
                    <Link
                      to={sub.href}
                      className="rf-mobile-drawer__link"
                      onClick={onClose}
                    >
                      <span>{sub.label}</span>
                    </Link>
                  )}
                </li>
              ))}
        </ul>

        <div className="rf-mobile-drawer__footer">
          <Link to="/account/login" className="rf-mobile-drawer__account" onClick={onClose}>
            <Icon name="account" size={16} />
            <span>Log in</span>
          </Link>
          <p className="rf-mobile-drawer__register">
            No account yet?{' '}
            <Link to="/account/register" onClick={onClose}>
              Create Account
            </Link>
          </p>
          <div className="rf-mobile-drawer__social">
            <a
              href="https://www.facebook.com/houseofstori?mibextid=LQQJ4d"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Icon name="facebook" size={18} />
            </a>
            <a
              href="https://www.instagram.com/redflame_india/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Icon name="instagram" size={18} />
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
