import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MENUS } from '../data';
import { useCart } from '../cart';
import { useWishlist } from '../wishlist';
import Icon from './Icon';
import MobileMenu from './MobileMenu';
import SearchModal from './SearchModal';

export default function Header() {
  const { pathname } = useLocation();
  const { count, openDrawer } = useCart();
  const { count: wishCount } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const navItems = MENUS['redflame-menu'] || [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  return (
    <>
      <header
        className={`rf-header-wrapper${scrolled ? ' shopify-section-header-sticky animate' : ''}`}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="rf-header page-width">
          {/* Mobile Hamburger (<=989px) */}
          <button
            type="button"
            className="rf-icon-btn rf-header__burger"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Icon name="hamburger" size={22} />
          </button>

          {/* Desktop Inline Menu */}
          <nav className="rf-header__nav" aria-label="Main navigation">
            <ul className="list-menu--inline">
              {navItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isOpen = openMenu === item.label;
                return (
                  <li
                    key={item.label}
                    className={`header__menu-item${isOpen ? ' is-open' : ''}`}
                    onMouseEnter={() => setOpenMenu(hasChildren ? item.label : null)}
                    onMouseLeave={() => hasChildren && setOpenMenu(null)}
                  >
                    {hasChildren ? (
                      <button
                        type="button"
                        className="rf-header__link rf-header__trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenMenu(isOpen ? null : item.label)}
                      >
                        <span>{item.label}</span>
                        <Icon name="caret-down" size={12} />
                      </button>
                    ) : item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rf-header__link"
                      >
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <Link to={item.href} className="rf-header__link">
                        <span>{item.label}</span>
                      </Link>
                    )}

                    {hasChildren && isOpen && (
                      <ul className="header__submenu" role="list">
                        {item.children!.map((child) => (
                          <li key={child.label}>
                            {child.external ? (
                              <a
                                href={child.href}
                                target={child.href.startsWith('http') ? '_blank' : undefined}
                                rel={child.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                onClick={() => setOpenMenu(null)}
                              >
                                {child.label}
                              </a>
                            ) : (
                              <Link to={child.href} onClick={() => setOpenMenu(null)}>
                                {child.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Centred Logo */}
          <Link to="/" className="rf-header__logo" aria-label="Red Flame Home">
            <img src="/icons/final_logo.svg" alt="RED FLAME" width={150} height={24} />
          </Link>

          {/* Right Icons */}
          <div className="rf-header__icons">
            <button
              type="button"
              className="rf-icon-btn"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <Icon name="search" size={19} />
            </button>

            <Link
              to="/account/wishlist"
              className="rf-icon-btn header-smartwishlist"
              aria-label="Wishlist"
            >
              <Icon name="heart" size={19} />
              {wishCount > 0 && <span className="rf-count-bubble">{wishCount}</span>}
            </Link>

            <Link
              to="/account/login"
              className="rf-icon-btn rf-header__account"
              aria-label="Account"
            >
              <Icon name="account" size={19} />
            </Link>

            <button
              type="button"
              className="rf-icon-btn cart-icon-bubble"
              aria-label="Cart"
              onClick={openDrawer}
            >
              <Icon name="cart" size={19} />
              {count > 0 && <span className="rf-count-bubble">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} items={navItems} onClose={() => setMobileOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
