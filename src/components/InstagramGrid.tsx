import { INSTAGRAM_POSTS } from '../data';
import Img from './Img';

export default function InstagramGrid() {
  return (
    <section className="rf-insta-section page-width" aria-labelledby="insta-heading">
      <div className="rf-insta-section__head">
        <h2 id="insta-heading" className="rf-insta-section__title">
          Follow us on Instagram
        </h2>
        <a
          href="https://www.instagram.com/redflame_india/"
          target="_blank"
          rel="noopener noreferrer"
          className="rf-insta-section__handle"
        >
          @redflame_india
        </a>
      </div>
      <div id="insta-feed" className="rf-insta-grid">
        {INSTAGRAM_POSTS.map((post, idx) => (
          <a
            key={idx}
            href={post.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rf-insta-grid__item"
          >
            <Img src={post.image} alt={post.alt} defaultWidth={533} loading="lazy" />
          </a>
        ))}
      </div>
    </section>
  );
}
