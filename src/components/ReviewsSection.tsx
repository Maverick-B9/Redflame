import Icon from './Icon';

interface ReviewsSectionProps {
  productTitle: string;
}

export default function ReviewsSection({ productTitle }: ReviewsSectionProps) {
  // TODO(integration): Connect Judge.me public API when NEXT_PUBLIC_JUDGEME_SHOP_DOMAIN is configured.
  return (
    <section className="rf-reviews page-width" aria-labelledby="reviews-heading">
      <div className="rf-reviews__head">
        <h2 id="reviews-heading">Customer Reviews</h2>
        <div className="rf-reviews__summary">
          <div className="rf-reviews__stars" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, i) => (
              <Icon key={i} name="star" size={14} />
            ))}
          </div>
          <span>Be the first to review {productTitle}</span>
        </div>
      </div>
    </section>
  );
}
