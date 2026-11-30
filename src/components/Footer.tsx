import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { catalog } from '../api';
import { MENUS } from '../data';
import Icon from './Icon';

const PAYMENT_LABELS = ['Visa', 'RuPay', 'Apple Pay', 'UPI', 'G Pay', 'Mastercard', 'AMEX'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [openCol, setOpenCol] = useState<string | null>(null);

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
        <div className="rf-footer__cols">
          {renderLinkCol('Terms & Policies', termsLinks)}
          {renderLinkCol('Company Info', companyLinks)}
          {renderLinkCol('Brands by House of Stori', brandLinks)}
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
            <button type="submit" className="rf-btn rf-btn--tertiary rf-footer__submit">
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

        <div className="rf-footer__right">
          <ul className="rf-footer__payments" aria-label="Payment methods">
            {PAYMENT_LABELS.map((label) => (
              <li key={label} className="rf-footer__pay-badge">
                {label}
              </li>
            ))}
          </ul>
          <small className="rf-footer__copyright">&copy; 2025 RED FLAME.</small>
        </div>
      </div>
    </footer>
  );
}
