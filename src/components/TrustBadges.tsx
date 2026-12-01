// Conversion Bear trust payment icons matching live PDP under price divider
export default function TrustBadges() {
  return (
    <div className="rf-trust-badges" aria-label="Accepted payment methods">
      <svg viewBox="0 0 38 24" width="32" height="20" role="img" aria-label="Mastercard">
        <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".08" fill="#FFF" />
        <circle cx="14.6" cy="12" r="7" fill="#EB001B" />
        <circle cx="23.4" cy="12" r="7" fill="#F79E1B" />
        <path d="M22.3 12c0-2.4-1.3-4.5-3.3-5.7-2 1.2-3.3 3.3-3.3 5.7s1.3 4.5 3.3 5.7c2-1.2 3.3-3.3 3.3-5.7z" fill="#FF5F00" />
      </svg>
      <svg viewBox="0 0 38 24" width="32" height="20" role="img" aria-label="Visa">
        <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".08" fill="#FFF" />
        <text x="19" y="15.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#142FBD" fontFamily="sans-serif">VISA</text>
      </svg>
      <svg viewBox="0 0 38 24" width="32" height="20" role="img" aria-label="UPI">
        <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".08" fill="#FFF" />
        <text x="17" y="15.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5F6368" fontFamily="sans-serif">UPI</text>
        <path fill="#097939" d="M28 16l3-4-1.5-4z" />
        <path fill="#ED752E" d="M26.5 16l3-4-1.5-4z" />
      </svg>
      <svg viewBox="0 0 38 24" width="32" height="20" role="img" aria-label="Amazon Pay">
        <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".08" fill="#FFF" />
        <text x="19" y="14.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#232F3E" fontFamily="sans-serif">pay</text>
        <path d="M11 17c4 2.5 11 2.5 16 0" stroke="#FF9900" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 38 24" width="32" height="20" role="img" aria-label="Google Pay">
        <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".08" fill="#FFF" />
        <text x="19" y="15" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#5F6368" fontFamily="sans-serif">G Pay</text>
      </svg>
      <svg viewBox="0 0 38 24" width="32" height="20" role="img" aria-label="PhonePe">
        <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".08" fill="#FFF" />
        <circle cx="11" cy="12" r="5" fill="#5F259F" />
        <text x="11" y="14.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF" fontFamily="sans-serif">पे</text>
        <text x="25" y="14.5" textAnchor="middle" fontSize="6" fontWeight="600" fill="#5F259F" fontFamily="sans-serif">PhonePe</text>
      </svg>
    </div>
  );
}
