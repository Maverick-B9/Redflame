import { Link } from 'react-router-dom';

export default function GiftCard() {
  return (
    <div className="page-width" style={{ padding: '60px 25px', textAlign: 'center' }}>
      <h1 className="main-page-title">Red Flame Gift Card</h1>
      <p>Use your gift card code at checkout.</p>
      <Link to="/" className="rf-btn rf-btn--primary">
        Shop now
      </Link>
    </div>
  );
}
