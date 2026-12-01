import { useState } from 'react';
import Icon from './Icon';

interface ReviewsSectionProps {
  productTitle: string;
}

export default function ReviewsSection({ productTitle }: ReviewsSectionProps) {
  const [writing, setWriting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // TODO(integration): Connect Judge.me public API when NEXT_PUBLIC_JUDGEME_SHOP_DOMAIN is configured.
  return (
    <section className="rf-reviews page-width" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="rf-reviews__title">
        Customer Reviews
      </h2>

      <div className="rf-reviews__widget">
        <div className="rf-reviews__col-left">
          <div className="rf-reviews__stars" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, i) => (
              <Icon key={i} name="star" size={14} />
            ))}
          </div>
          <p className="rf-reviews__count">Based on 1 review</p>
        </div>

        <div className="rf-reviews__histogram">
          {[
            { stars: 5, pct: 100, count: 1 },
            { stars: 4, pct: 0, count: 0 },
            { stars: 3, pct: 0, count: 0 },
            { stars: 2, pct: 0, count: 0 },
            { stars: 1, pct: 0, count: 0 },
          ].map((row) => (
            <div key={row.stars} className="rf-reviews__bar-row">
              <span className="rf-reviews__bar-stars">
                {Array.from({ length: 5 }, (_, idx) => (
                  <Icon
                    key={idx}
                    name="star"
                    size={11}
                    style={{ opacity: idx < row.stars ? 1 : 0.2 }}
                  />
                ))}
              </span>
              <span className="rf-reviews__bar-track">
                <span className="rf-reviews__bar-fill" style={{ width: `${row.pct}%` }} />
              </span>
              <span className="rf-reviews__bar-pct">{row.pct}% ({row.count})</span>
            </div>
          ))}
        </div>

        <div className="rf-reviews__col-right">
          <button
            type="button"
            className="rf-btn rf-btn--secondary rf-reviews__write-btn"
            onClick={() => setWriting((w) => !w)}
          >
            Write a review
          </button>
        </div>
      </div>

      {writing && (
        <form
          className="rf-reviews__form"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
            setWriting(false);
          }}
        >
          <input type="text" placeholder="Your name" required />
          <textarea rows={3} placeholder={`Review ${productTitle}`} required />
          <button type="submit" className="rf-btn rf-btn--primary">
            Submit Review
          </button>
        </form>
      )}
      {submitted && (
        <p className="rf-reviews__thanks">Thank you! Your review has been submitted.</p>
      )}
    </section>
  );
}
