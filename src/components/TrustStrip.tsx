import { TRUST_STRIP_ITEMS } from '../data';

export default function TrustStrip() {
  return (
    <section className="rf-trust-strip" aria-label="Store guarantees">
      <div className="footer-top-icon page-width">
        {TRUST_STRIP_ITEMS.map((item) => (
          <div key={item.alt} className="icn-box">
            <img src={item.icon} alt={item.alt} width={45} height={45} loading="lazy" />
            <h4>
              {item.line1}
              <br />
              {item.line2}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}
