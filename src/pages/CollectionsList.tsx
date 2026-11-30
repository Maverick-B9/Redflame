import { Link } from 'react-router-dom';
import { COLLECTIONS_META, SITE_URL } from '../data';
import { useDocumentMeta } from '../hooks';

export default function CollectionsList() {
  useDocumentMeta({
    title: 'Collections | Red Flame',
    canonical: `${SITE_URL}/collections`,
  });

  return (
    <div className="page-width" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <h1 className="main-page-title" style={{ textAlign: 'center' }}>
        Collections
      </h1>
      <div className="rf-collections-grid">
        {Object.values(COLLECTIONS_META).map((c) => (
          <Link
            key={c.handle}
            to={`/collections/${c.handle}`}
            className="rf-collections-card"
          >
            <span>{c.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
