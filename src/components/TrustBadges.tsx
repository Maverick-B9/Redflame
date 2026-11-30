const BADGES = ['Mastercard', 'Visa', 'UPI', 'Pay', 'G Pay', 'PhonePe'];

export default function TrustBadges() {
  return (
    <div className="rf-trust-badges" aria-label="Accepted payment methods">
      {BADGES.map((label) => (
        <span key={label} className="rf-trust-badges__item">
          {label}
        </span>
      ))}
    </div>
  );
}
