import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../cart';
import Breadcrumbs from '../components/Breadcrumbs';
import Icon from '../components/Icon';
import Img from '../components/Img';
import RemoveConfirmModal from '../components/RemoveConfirmModal';
import { inr, SITE_URL } from '../data';
import { useDocumentMeta } from '../hooks';

export default function Cart() {
  const { lines, subtotal, setQty, removeAt, clear } = useCart();
  const [searchParams] = useSearchParams();
  const [confirmIdx, setConfirmIdx] = useState<number | null>(null);
  const [checkedOut, setCheckedOut] = useState(searchParams.get('checkout') === '1');

  useDocumentMeta({
    title: 'Your Shopping Cart | Red Flame',
    canonical: `${SITE_URL}/cart`,
  });

  if (checkedOut && lines.length > 0) {
    return (
      <div className="page-width rf-cart-page">
        <div className="rf-cart-confirm">
          <h1>Mock Checkout Confirmation</h1>
          <p>
            In production with a Shopify Storefront token, Checkout redirects directly to{' '}
            <code>cart.checkoutUrl</code>.
          </p>
          <p>
            Order Subtotal: <strong>{inr(subtotal)}</strong>
          </p>
          <button
            type="button"
            className="rf-btn rf-btn--primary"
            onClick={() => {
              clear();
              setCheckedOut(false);
            }}
          >
            Complete &amp; Clear Mock Cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-width rf-cart-page">
      <div className="rf-cart-page__header">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />
        <h1 className="main-page-title">Your cart</h1>
      </div>

      {lines.length === 0 ? (
        <div className="rf-cart-page__empty">
          <p>Your cart is empty.</p>
          <Link to="/collections/red-flame-new-arrivals" className="rf-btn rf-btn--primary">
            Continue shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {lines.map((line, idx) => (
              <div key={line.id} className="rf-cart-page__row">
                <Link to={`/products/${line.product.handle}`} className="rf-cart-page__img">
                  <Img
                    src={line.product.images[0]?.url || ''}
                    alt={line.product.title}
                    defaultWidth={165}
                  />
                </Link>
                <div className="rf-cart-page__info">
                  <Link to={`/products/${line.product.handle}`} className="rf-cart-item__name">
                    {line.product.title}
                  </Link>
                  <div className="rf-cart-item__variant">{line.variantTitle}</div>
                  <div className="rf-cart-item__price">{inr(line.price)}</div>
                </div>
                <div className="rf-qty-stepper rf-qty-stepper--page">
                  <button
                    type="button"
                    aria-label={`Decrease quantity for ${line.product.title}`}
                    onClick={() => (line.qty === 1 ? setConfirmIdx(idx) : setQty(idx, -1))}
                  >
                    <Icon name="minus" size={12} />
                  </button>
                  <span>{line.qty}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity for ${line.product.title}`}
                    onClick={() => setQty(idx, 1)}
                  >
                    <Icon name="plus" size={12} />
                  </button>
                </div>
                <div className="rf-cart-page__line-total">{inr(line.price * line.qty)}</div>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <div className="rf-cart-footer__totals">
              <span className="rf-cart-footer__label">Subtotal</span>
              <span className="rf-cart-footer__value">{inr(subtotal)}</span>
            </div>
            <div className="rf-cart-footer__ctas">
              <button
                type="button"
                className="rf-btn rf-btn--primary rf-checkout-btn rf-cart-page__checkout"
                onClick={() => setCheckedOut(true)}
              >
                <span className="rf-checkout-btn__main">Checkout</span>
                <small className="rf-checkout-btn__sub">5% Off on Prepaid</small>
              </button>
              <Link
                to="/collections/red-flame-new-arrivals"
                className="rf-btn rf-btn--secondary"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </>
      )}

      <RemoveConfirmModal
        open={confirmIdx !== null}
        itemTitle={confirmIdx !== null ? lines[confirmIdx]?.product.title || 'item' : ''}
        onConfirm={() => {
          if (confirmIdx !== null) removeAt(confirmIdx);
          setConfirmIdx(null);
        }}
        onCancel={() => setConfirmIdx(null)}
      />
    </div>
  );
}
