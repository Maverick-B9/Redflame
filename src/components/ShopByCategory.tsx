import { Link } from 'react-router-dom';
import { SHOP_BY_CATEGORY } from '../data';
import Img from './Img';

export default function ShopByCategory() {
  return (
    <section className="rf-category-section" aria-labelledby="shop-by-category-heading">
      <h2 id="shop-by-category-heading" className="rf-category-section__title">
        Shop by Category
      </h2>
      <div className="rf-category-grid">
        {SHOP_BY_CATEGORY.map((tile) => (
          <Link key={tile.label} to={tile.href} className="rf-category-tile">
            <div className="rf-category-tile__media">
              <Img
                src={tile.image}
                alt={tile.label}
                defaultWidth={720}
                loading="lazy"
              />
            </div>
            <h3 className="rf-category-tile__label">{tile.label}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
