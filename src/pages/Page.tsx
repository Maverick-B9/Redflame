import { Link, useParams } from 'react-router-dom';
import { catalog } from '../api';
import { SITE_URL } from '../data';
import { useData, useDocumentMeta } from '../hooks';

export default function Page() {
  const { slug = '' } = useParams();
  const page = useData(() => catalog.getPage(slug), [slug]);

  useDocumentMeta({
    title: page ? `${page.title} | Red Flame` : 'Red Flame',
    canonical: `${SITE_URL}/pages/${slug}`,
  });

  if (!page) {
    return (
      <div className="page-width--narrow" style={{ padding: '48px 25px' }}>
        <h1 className="main-page-title">{slug.replace(/-/g, ' ')}</h1>
        <p>This page is available on the live Red Flame storefront.</p>
        <Link to="/" className="rf-btn rf-btn--secondary">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="informatic-page page-width--narrow" style={{ padding: '40px 25px' }}>
      <div className="informatic-page-content">
        <h1 className="main-page-title">{page.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: page.contentHtml }} />
      </div>
    </div>
  );
}
