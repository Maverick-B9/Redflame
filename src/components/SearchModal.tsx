import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { catalog } from '../api';
import { inr, type Product } from '../data';
import Icon from './Icon';
import Img from './Img';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [popular, setPopular] = useState<string[]>([
    'Shirts',
    'Linen Shirt',
    'Travel Pant',
    'Overshirt',
    'T-Shirts',
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    catalog.predictiveSearch(query).then((res) => {
      if (!active) return;
      setProducts(res.products);
      if (res.queries.length) setPopular(res.queries);
    });
    return () => {
      active = false;
    };
  }, [query, open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onClose();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="rf-search-overlay" onClick={onClose} role="presentation">
      <div
        className="rf-search-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Search store"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="page-width">
          <form className="rf-search-modal__form" onSubmit={handleSubmit}>
            <Icon name="search" size={18} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for shirts, trousers, overshirts..."
              aria-label="Search"
              className="rf-search-modal__input"
            />
            <button
              type="button"
              className="rf-icon-btn"
              aria-label="Close search"
              onClick={onClose}
            >
              <Icon name="close" size={20} />
            </button>
          </form>

          {!query.trim() ? (
            <div className="popluar-search">
              <h3>Popular Searches</h3>
              <div className="popluar-search__links">
                {popular.map((term) => (
                  <Link
                    key={term}
                    to={`/search?q=${encodeURIComponent(term)}`}
                    onClick={onClose}
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="rf-search-modal__results">
              {products.length === 0 ? (
                <p className="rf-search-modal__empty">No products found for "{query}".</p>
              ) : (
                <>
                  <div className="rf-search-modal__grid">
                    {products.map((p) => {
                      const v = p.variants[0];
                      return (
                        <Link
                          key={p.handle}
                          to={`/products/${p.handle}`}
                          className="rf-search-modal__item"
                          onClick={onClose}
                        >
                          <Img src={p.images[0]?.url || ''} alt={p.title} defaultWidth={360} />
                          <div>
                            <div className="rf-search-modal__title">{p.title}</div>
                            <div className="rf-search-modal__price">{inr(v?.price ?? 0)}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="rf-search-modal__more">
                    <button
                      type="button"
                      className="rf-btn rf-btn--secondary"
                      onClick={() => {
                        onClose();
                        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
                      }}
                    >
                      Search for "{query}"
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
