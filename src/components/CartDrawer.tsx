import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../cart';
import { inr } from '../data';
import Icon from './Icon';
import Img from './Img';
import RemoveConfirmModal from './RemoveConfirmModal';

export default function CartDrawer() {
  const {
    lines,
    count,
    subtotal,
    drawerOpen,
    closeDrawer,
    setQty,
    removeAt,
  } = useCart();
  const [confirmIdx, setConfirmIdx] = useState<number | null>(null);
  const navigate = useNavigate();

  const goKwikEnabled =
    import.meta.env.NEXT_PUBLIC_GOKWIK_ENABLED === 'true' ||
    import.meta.env.NEXT_PUBLIC_GOKWIK_ENABLED === undefined;

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && confirmIdx === null) closeDrawer();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen, closeDrawer, confirmIdx]);

  if (!drawerOpen) return null;

  const handleCheckout = () => {
    closeDrawer();
    navigate('/cart?checkout=1');
  };

  return (
    <>
      <div className="rf-cart-overlay" onClick={closeDrawer} role="presentation">
        <aside
          id="CartDrawer"
          className="rf-cart-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="rf-cart-drawer__head">
            <div className="rf-cart-drawer__title-row">
              <h2>Cart</h2>
              <span className="rf-cart-drawer__count">
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              type="button"
              className="rf-icon-btn"
              aria-label="Close cart"
              onClick={closeDrawer}
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <div className="rf-cart-drawer__items">
            {lines.length === 0 ? (
              <div className="rf-cart-drawer__empty">
                <p>Your cart is empty</p>
                <Link
                  to="/collections/red-flame-new-arrivals"
                  className="rf-btn rf-btn--primary"
                  onClick={closeDrawer}
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              lines.map((line, idx) => (
                <div key={line.id} className="rf-cart-item">
                  <Link
                    to={`/products/${line.product.handle}`}
                    className="rf-cart-item__img"
                    onClick={closeDrawer}
                  >
                    <Img
                      src={line.product.images[0]?.url || ''}
                      alt={line.product.title}
                      defaultWidth={165}
                    />
                  </Link>
                  <div className="rf-cart-item__details">
                    <div className="rf-cart-item__top">
                      <Link
                        to={`/products/${line.product.handle}`}
                        className="rf-cart-item__name"
                        onClick={closeDrawer}
                      >
                        {line.product.title}
                      </Link>
                      <button
                        type="button"
                        className="rf-cart-item__remove"
                        aria-label={`Remove ${line.product.title}`}
                        onClick={() => setConfirmIdx(idx)}
                      >
                        <Icon name="close" size={14} />
                      </button>
                    </div>
                    <div className="rf-cart-item__variant">{line.variantTitle}</div>
                    <div className="rf-cart-item__bottom">
                      <div className="rf-qty-stepper">
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${line.product.title}`}
                          onClick={() =>
                            line.qty === 1 ? setConfirmIdx(idx) : setQty(idx, -1)
                          }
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
                      <span className="rf-cart-item__price">
                        {inr(line.price * line.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {lines.length > 0 && (
            <div className="rf-cart-drawer__footer">
              <div className="rf-cart-drawer__subtotal">
                <span>Subtotal:</span>
                <span>{inr(subtotal)}</span>
              </div>
              <p className="rf-cart-drawer__tax-note">
                Tax included. Shipping calculated at checkout.
              </p>
              <button
                type="button"
                className="rf-btn rf-btn--primary rf-btn--full rf-checkout-btn"
                onClick={handleCheckout}
              >
                <span className="rf-checkout-btn__main">Checkout</span>
                {goKwikEnabled && (
                  <small className="rf-checkout-btn__sub">5% Off on Prepaid</small>
                )}
              </button>
              <button
                type="button"
                className="rf-continue-link"
                onClick={closeDrawer}
              >
                Continue Shopping
              </button>
            </div>
          )}
        </aside>
      </div>

      <RemoveConfirmModal
        open={confirmIdx !== null}
        itemTitle={confirmIdx !== null ? lines[confirmIdx]?.product.title || 'item' : ''}
        onConfirm={() => {
          if (confirmIdx !== null) removeAt(confirmIdx);
          setConfirmIdx(null);
        }}
        onCancel={() => setConfirmIdx(null)}
      />
    </>
  );
}
