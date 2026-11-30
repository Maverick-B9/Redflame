import { Link, useParams } from 'react-router-dom';
import { catalog } from '../api';
import { SITE_URL } from '../data';
import { useData, useDocumentMeta } from '../hooks';

export default function Article() {
  const { slug = '' } = useParams();
  const article = useData(() => catalog.getArticle('post', slug), [slug]);
  const latest = useData(() => catalog.getBlogArticles('post', { first: 3 }), []) ?? [];

  useDocumentMeta({
    title: article ? `${article.title} | Red Flame` : 'Article | Red Flame',
    description: article?.excerpt,
    canonical: article ? `${SITE_URL}/blogs/post/${article.slug}` : undefined,
    jsonLd: article
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          datePublished: article.publishedAt,
          author: { '@type': 'Person', name: article.author },
          image: article.image,
        }
      : undefined,
  });

  if (!article) {
    return (
      <div className="page-width--narrow" style={{ padding: '48px 25px' }}>
        <h1 className="main-page-title">Article not found</h1>
        <Link to="/blogs/post" className="rf-btn rf-btn--secondary">
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <>
      <article className="rf-article page-width--narrow">
        <header className="rf-article__header">
          <div className="rf-article-card__meta">
            {article.publishedAt} &middot; {article.author}
          </div>
          <h1 className="main-page-title">{article.title}</h1>
        </header>
        <div className="rf-article__hero">
          <img src={article.image} alt={article.title} />
        </div>
        <div
          className="informatic-page-content"
          dangerouslySetInnerHTML={{ __html: article.contentHtml }}
        />
      </article>

      <section className="featured-blog page-width">
        <h2 style={{ fontSize: 22, marginBottom: 24 }}>Latest Articles</h2>
        <div className="rf-blog-grid">
          {latest.map((a) => (
            <article key={a.slug} className="rf-article-card">
              <Link to={`/blogs/post/${a.slug}`} className="rf-article-card__img">
                <img src={a.image} alt={a.title} loading="lazy" />
              </Link>
              <div className="rf-article-card__body">
                <div className="rf-article-card__meta">{a.publishedAt}</div>
                <h3 className="rf-article-card__title">
                  <Link to={`/blogs/post/${a.slug}`}>{a.title}</Link>
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
