import { Link } from 'react-router-dom';
import { catalog } from '../api';
import { SITE_URL } from '../data';
import { useData, useDocumentMeta } from '../hooks';

export default function Blog() {
  const articles = useData(() => catalog.getBlogArticles('post'), []) ?? [];

  useDocumentMeta({
    title: 'Journal | Red Flame',
    canonical: `${SITE_URL}/blogs/post`,
  });

  return (
    <div className="rf-blog-page page-width">
      <h1 className="main-page-title" style={{ textAlign: 'center', marginTop: 24 }}>
        Journal
      </h1>
      <div className="rf-blog-grid">
        {articles.map((article) => (
          <article key={article.slug} className="rf-article-card">
            <Link to={`/blogs/post/${article.slug}`} className="rf-article-card__img">
              <img src={article.image} alt={article.title} loading="lazy" />
            </Link>
            <div className="rf-article-card__body">
              <div className="rf-article-card__meta">
                <span>{article.publishedAt}</span> &middot; <span>{article.author}</span>
              </div>
              <h2 className="rf-article-card__title">
                <Link to={`/blogs/post/${article.slug}`}>{article.title}</Link>
              </h2>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
