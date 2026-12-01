import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { catalog } from '../api';
import { MENUS } from '../data';
import FooterPaymentIcons from './FooterPaymentIcons';
import Icon from './Icon';

const POPULAR_SEARCH_GROUPS = [
  {
    title: 'Shirts Categories',
    links: [
      { label: 'Printed Shirts', href: '/collections/red-flame-printed-shirts' },
      { label: 'Checked Shirts', href: '/collections/red-flame-checked-shirts' },
      { label: 'Striped Shirts', href: '/collections/red-flame-striped-shirts' },
      { label: 'Resort Shirts', href: '/collections/resort-shirts' },
      { label: 'Linen Shirts', href: '/collections/red-flame-linen-shirts' },
      { label: 'Denim Shirts', href: '/collections/red-flame-denim-shirts' },
      { label: 'Short Sleeve Shirts', href: '/collections/short-sleeve-shirt' },
      { label: 'Overshirts', href: '/collections/red-flame-over-shirts' },
    ],
  },
  {
    title: 'Polos & T-Shirts',
    links: [
      { label: 'Solid Polos', href: '/collections/polo-t-shirt' },
      { label: 'Crew Neck T-Shirts', href: '/collections/t-shirt' },
    ],
  },
  {
    title: 'Bottoms Categories',
    links: [
      { label: 'Trousers', href: '/collections/red-flame-trousers' },
      { label: '4-Way Stretch Trousers', href: '/collections/4-way-stretch-trousers' },
      { label: 'Travel Pants', href: '/collections/red-flame-trousers?uff_bsouiu_tags=Travel%20Pant' },
      { label: 'Shorts', href: '/collections/red-flame-shorts' },
      { label: 'Jeans', href: '/collections/jeans' },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [openCol, setOpenCol] = useState<string | null>(null);
  const [popularOpen, setPopularOpen] = useState(false);

  const termsLinks = MENUS['terms-policie'] || [];
  const companyLinks = MENUS['company-info'] || [];
  const brandLinks = MENUS['our-brands'] || [];

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const res = await catalog.subscribeNewsletter(email.trim());
    setStatus(res);
    if (res.ok) setEmail('');
  };

  const renderLinkCol = (title: string, links: typeof termsLinks) => {
    const isOpen = openCol === title;
    return (
      <div className={`rf-footer__col${isOpen ? ' is-open' : ''}`}>
        <button
          type="button"
          className="rf-footer__heading-btn"
          aria-expanded={isOpen}
          onClick={() => setOpenCol(isOpen ? null : title)}
        >
          <span>{title}</span>
          <Icon name="caret-down" size={14} className="rf-footer__chev" />
        </button>
        <h3 className="rf-footer__heading">{title}</h3>
        <ul className="rf-footer__list">
          {links.map((item) => (
            <li key={item.label}>
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              ) : (
                <Link to={item.href}>{item.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <footer className="rf-footer">
      <div className="page-width rf-footer__top">
        <div className="rf-footer__left">
          <div className="rf-footer__cols">
            {renderLinkCol('Terms & Policies', termsLinks)}
            {renderLinkCol('Company Info', companyLinks)}
            {renderLinkCol('Brands by House of Stori', brandLinks)}
          </div>

          <div className="popular-search">
            <button
              type="button"
              id="show-hidden-menu"
              aria-expanded={popularOpen}
              onClick={() => setPopularOpen((p) => !p)}
            >
              <span>Popular Searches</span>
              <Icon
                name="caret-down"
                size={12}
                className={`popular-search__chev${popularOpen ? ' is-open' : ''}`}
              />
            </button>
            {popularOpen && (
              <div className="hidden-menu">
                {POPULAR_SEARCH_GROUPS.map((grp) => (
                  <div key={grp.title} className="popular-search__group">
                    <h4 className="title-head">{grp.title}</h4>
                    <ul className="category-items">
                      {grp.links.map((l) => (
                        <li key={l.label}>
                          <Link to={l.href}>{l.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="rf-footer__subscribe">
          <h3 className="rf-footer__heading">Subscribe now for special offers</h3>
          <form className="rf-footer__form" onSubmit={handleSubscribe} noValidate>
            <label htmlFor="rf-newsletter-email" className="sr-only">
              Email
            </label>
            <input
              id="rf-newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-mail"
              required
              className="rf-footer__input"
            />
            <button type="submit" className="rf-footer__submit">
              Subscribe
            </button>
          </form>
          {status && (
            <p className={`rf-footer__status${status.ok ? ' is-ok' : ' is-err'}`}>
              {status.message}
            </p>
          )}
          <p className="rf-footer__note">
            Want exclusive offers and first access to products? Sign up for email alerts.
          </p>
        </div>
      </div>

      <div className="page-width rf-footer__bottom">
        <div className="rf-footer__social">
          <a
            href="https://www.facebook.com/houseofstori?mibextid=LQQJ4d"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <svg aria-hidden="true" viewBox="0 0 18 18" width="18" height="18">
              <path
                d="M18 9.05482C18 4.05345 13.9711 0 9 0C4.02891 0 0 4.05345 0 9.05482C0 13.5752 3.29062 17.3209 7.59375 18V11.6722H5.30859V9.05482H7.59375V7.05993C7.59375 4.79092 8.93672 3.53704 10.9934 3.53704C11.9777 3.53704 13.0078 3.71389 13.0078 3.71389V5.94223H11.8723C10.7543 5.94223 10.4062 6.64079 10.4062 7.35704V9.05482H12.9023L12.5033 11.6722H10.4062V18C14.7094 17.3209 18 13.5752 18 9.05482Z"
                fill="currentColor"
              />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/redflame_india/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg aria-hidden="true" viewBox="0 0 18 18" width="18" height="18" fill="none">
              <path
                d="M9.0013 0.736328C11.2655 0.736328 11.548 0.744661 12.4363 0.786328C13.3238 0.827995 13.928 0.967162 14.4596 1.17383C15.0096 1.38549 15.473 1.67216 15.9363 2.13466C16.36 2.55124 16.6879 3.05515 16.8971 3.61133C17.103 4.14216 17.243 4.74716 17.2846 5.63466C17.3238 6.52299 17.3346 6.80549 17.3346 9.06966C17.3346 11.3338 17.3263 11.6163 17.2846 12.5047C17.243 13.3922 17.103 13.9963 16.8971 14.528C16.6885 15.0845 16.3606 15.5885 15.9363 16.0047C15.5196 16.4283 15.0157 16.7561 14.4596 16.9655C13.9288 17.1713 13.3238 17.3113 12.4363 17.353C11.548 17.3922 11.2655 17.403 9.0013 17.403C6.73714 17.403 6.45464 17.3947 5.5663 17.353C4.6788 17.3113 4.07464 17.1713 3.54297 16.9655C2.98657 16.7567 2.48257 16.4288 2.0663 16.0047C1.64247 15.5881 1.31458 15.0842 1.10547 14.528C0.898802 13.9972 0.759635 13.3922 0.717969 12.5047C0.678802 11.6163 0.667969 11.3338 0.667969 9.06966C0.667969 6.80549 0.676302 6.52299 0.717969 5.63466C0.759635 4.74633 0.898802 4.14299 1.10547 3.61133C1.314 3.05481 1.64197 2.55076 2.0663 2.13466C2.48269 1.71069 2.98666 1.38277 3.54297 1.17383C4.07464 0.967162 4.67797 0.827995 5.5663 0.786328C6.45464 0.747161 6.73714 0.736328 9.0013 0.736328ZM9.0013 4.90299C7.89623 4.90299 6.83643 5.34198 6.05502 6.12338C5.27362 6.90478 4.83464 7.96459 4.83464 9.06966C4.83464 10.1747 5.27362 11.2345 6.05502 12.0159C6.83643 12.7973 7.89623 13.2363 9.0013 13.2363C10.1064 13.2363 11.1662 12.7973 11.9476 12.0159C12.729 11.2345 13.168 10.1747 13.168 9.06966C13.168 7.96459 12.729 6.90478 11.9476 6.12338C11.1662 5.34198 10.1064 4.90299 9.0013 4.90299V4.90299ZM14.418 4.69466C14.418 4.41839 14.3082 4.15344 14.1129 3.95809C13.9175 3.76274 13.6526 3.65299 13.3763 3.65299C13.1 3.65299 12.8351 3.76274 12.6397 3.95809C12.4444 4.15344 12.3346 4.41839 12.3346 4.69466C12.3346 4.97093 12.4444 5.23588 12.6397 5.43123C12.8351 5.62658 13.1 5.73633 13.3763 5.73633C13.6526 5.73633 13.9175 5.62658 14.1129 5.43123C14.3082 5.23588 14.418 4.97093 14.418 4.69466ZM9.0013 6.56966C9.66434 6.56966 10.3002 6.83305 10.7691 7.30189C11.2379 7.77073 11.5013 8.40662 11.5013 9.06966C11.5013 9.7327 11.2379 10.3686 10.7691 10.8374C10.3002 11.3063 9.66434 11.5697 9.0013 11.5697C8.33826 11.5697 7.70238 11.3063 7.23353 10.8374C6.76469 10.3686 6.5013 9.7327 6.5013 9.06966C6.5013 8.40662 6.76469 7.77073 7.23353 7.30189C7.70238 6.83305 8.33826 6.56966 9.0013 6.56966V6.56966Z"
                fill="currentColor"
              />
            </svg>
          </a>
        </div>

        <div className="rf-footer__right">
          <FooterPaymentIcons />
          <small className="rf-footer__copyright">&copy; 2025 RED FLAME.</small>
        </div>
      </div>
    </footer>
  );
}
