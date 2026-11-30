import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS, SITE_URL } from '../data';
import { useDocumentMeta } from '../hooks';
import { useWishlist } from '../wishlist';

export default function Account() {
  const { pathname } = useLocation();
  const { handles } = useWishlist();
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [signedInUser, setSignedInUser] = useState<string | null>(null);

  useDocumentMeta({
    title: 'Account | Red Flame',
    canonical: `${SITE_URL}${pathname}`,
  });

  const wishedProducts = MOCK_PRODUCTS.filter((p) => handles.includes(p.handle));
  const isWishlist = pathname.includes('/wishlist');
  const isRegister = pathname.includes('/register');
  const isRecover = pathname.includes('/recover');

  const handleOtpSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      if (phone.trim() || email.trim()) setOtpSent(true);
      return;
    }
    if (otp.trim()) {
      setSignedInUser(phone || email || 'Guest');
    }
  };

  if (signedInUser || isWishlist) {
    return (
      <div className="rf-account-area page-width">
        <div className="rf-account-layout">
          <aside className="rf-account-nav">
            <h2 className="rf-account-greeting">
              Hello, {signedInUser || 'Guest'}
            </h2>
            <ul>
              <li>
                <Link to="/account">Orders</Link>
              </li>
              <li>
                <Link to="/account/addresses">Addresses</Link>
              </li>
              <li>
                <Link to="/account/wishlist">Wishlist ({handles.length})</Link>
              </li>
              {signedInUser && (
                <li>
                  <button
                    type="button"
                    className="rf-account-logout"
                    onClick={() => {
                      setSignedInUser(null);
                      setOtpSent(false);
                      setOtp('');
                    }}
                  >
                    Log out
                  </button>
                </li>
              )}
            </ul>
          </aside>

          <section className="rf-account-content">
            {isWishlist ? (
              <>
                <h1 className="main-page-title">My Wishlist</h1>
                {wishedProducts.length === 0 ? (
                  <p>Your wishlist is empty.</p>
                ) : (
                  <div className="rf-home-grid">
                    {wishedProducts.map((p) => (
                      <ProductCard key={p.handle} product={p} showCompareAt showSavings />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                <h1 className="main-page-title">My Orders</h1>
                <div className="rf-account-card">
                  <p>You have not placed any orders yet.</p>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    );
  }

  // TODO(integration): Connect Simplify My Login / Shopify Customer Account API for live OTP authentication.
  return (
    <div className="customer login">
      <div className="login__form">
        <h1 className="rf-login__title">
          {isRegister ? 'Create Account' : isRecover ? 'Reset Password' : 'Sign in'}
        </h1>
        <p className="rf-login__sub">
          {isRegister
            ? 'Create your Red Flame account'
            : isRecover
            ? 'Enter your email to reset your password'
            : 'Sign in or create an account'}
        </p>

        <button
          type="button"
          className="rf-social-btn"
          onClick={() => setSignedInUser('Google User')}
        >
          Continue with Google
        </button>

        <div className="rf-login__divider">
          <span>or</span>
        </div>

        <form onSubmit={handleOtpSubmit} className="rf-login__fields">
          {!isRecover && (
            <div className="rf-phone-row">
              <select aria-label="Country code" defaultValue="+91" className="rf-login__input rf-login__cc">
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
              </select>
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rf-login__input"
              />
            </div>
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rf-login__input"
          />

          {otpSent && (
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="rf-login__input rf-login__otp"
            />
          )}

          <button type="submit" className="rf-login__submit">
            {otpSent ? 'Verify & Sign In' : 'Submit'}
          </button>
        </form>

        <div className="rf-login__links">
          {!isRegister && <Link to="/account/register">Create account</Link>}
          {!isRecover && <Link to="/account/recover">Forgot password?</Link>}
          {(isRegister || isRecover) && <Link to="/account/login">Back to Sign in</Link>}
        </div>
      </div>
    </div>
  );
}
