import { Link } from 'react-router-dom';
import { COLLECTIONS_META, MOCK_ARTICLES, MOCK_PRODUCTS, SITE_URL } from '../data';
import { useDocumentMeta } from '../hooks';

export default function HtmlSitemap() {
  useDocumentMeta({
    title: 'Sitemap | Red Flame',
    canonical: `${SITE_URL}/pages/htmlsitemap`,
  });

  return (
    <div className="rf-sitemap page-width">
      <h1 className="rf-sitemap__title">SITEMAP</h1>
      <div className="rf-sitemap__cols">
        <div>
          <h2>Collections</h2>
          <ul>
            {Object.values(COLLECTIONS_META).map((c) => (
              <li key={c.handle}>
                <Link to={`/collections/${c.handle}`}>{c.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Products</h2>
          <ul>
            {MOCK_PRODUCTS.map((p) => (
              <li key={p.handle}>
                <Link to={`/products/${p.handle}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Blogs</h2>
          <ul>
            <li>
              <Link to="/blogs/post">Journal</Link>
            </li>
            {MOCK_ARTICLES.map((a) => (
              <li key={a.slug}>
                <Link to={`/blogs/post/${a.slug}`}>{a.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
