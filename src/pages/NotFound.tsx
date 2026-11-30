import { Link } from 'react-router-dom';
import { SITE_URL } from '../data';
import { useDocumentMeta } from '../hooks';

export default function NotFound() {
  useDocumentMeta({
    title: '404 Not Found | Red Flame',
    canonical: SITE_URL,
  });

  return (
    <div className="page-width" style={{ padding: '80px 25px', textAlign: 'center' }}>
      <h1 className="main-page-title">Page not found</h1>
      <p style={{ marginBottom: 24 }}>The page you requested does not exist.</p>
      <Link to="/collections/red-flame-new-arrivals" className="rf-btn rf-btn--primary">
        Continue shopping
      </Link>
    </div>
  );
}
