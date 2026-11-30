import type { OfferItem } from '../data';

interface OfferBoxProps {
  offers: OfferItem[];
}

export default function OfferBox({ offers }: OfferBoxProps) {
  if (!offers.length) return null;

  return (
    <div className="available-offer">
      <span className="bst-offer-hdg">BEST OFFERS</span>
      {offers.map((offer, idx) => (
        <div key={idx} className="offer-txt">
          {offer.code && <span className="offer-txt__code">- {offer.code}</span>}
          <small className="offer-txt__desc">- {offer.description}</small>
        </div>
      ))}
    </div>
  );
}
