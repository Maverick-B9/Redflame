import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import { catalog } from '../api';
import { useCart } from '../cart';
import Accordion from '../components/Accordion';
import Breadcrumbs from '../components/Breadcrumbs';
import ColourSiblings from '../components/ColourSiblings';
import Icon from '../components/Icon';
import Img from '../components/Img';
import OfferBox from '../components/OfferBox';
import Price from '../components/Price';
import ProductRecommendations from '../components/ProductRecommendations';
import ReviewsSection from '../components/ReviewsSection';
import SizeChartModal from '../components/SizeChartModal';
import TrustBadges from '../components/TrustBadges';
import TrustStrip from '../components/TrustStrip';
import VariantPicker from '../components/VariantPicker';
import {
  COMPANY_ADDRESS,
  DEFAULT_OFFERS,
  SITE_URL,
  type Product,
} from '../data';
import { useData, useDocumentMeta } from '../hooks';
import { useWishlist } from '../wishlist';

export default function ProductPage() {
  const { handle = '' } = useParams();
  const product = useData(() => catalog.getProduct(handle), [handle]);
  const [recs, setRecs] = useState<Product[]>([]);
  const { add } = useCart();
  const { has, toggle } = useWishlist();

  const [selectedSize, setSelectedSize] = useState('');
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileSwiper, setMobileSwiper] = useState<SwiperInstance | null>(null);

  useEffect(() => {
    document.body.classList.add('is-pdp-page');
    return () => document.body.classList.remove('is-pdp-page');
  }, []);

  useEffect(() => {
    if (!product) return;
    const firstAvailable =
      product.variants.find((v) => v.availableForSale)?.title ||
      product.variants[0]?.title ||
      '';
    setSelectedSize(firstAvailable);
    setActiveImgIdx(0);
    catalog.getRecommendations(product.id, 4).then(setRecs);
  }, [product]);

  const currentVariant =
    product?.variants.find((v) => v.title === selectedSize) ?? product?.variants[0];

  useDocumentMeta({
    title: product ? product.seo.title || `${product.title} | Red Flame` : 'Product | Red Flame',
    description: product?.seo.description,
    canonical: product ? `${SITE_URL}/products/${product.handle}` : undefined,
    jsonLd: product
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.title,
            image: product.images.map((i) => i.url),
            description: product.seo.description,
            sku: currentVariant?.sku,
            brand: { '@type': 'Brand', name: 'Red Flame' },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'INR',
              price: currentVariant?.price ?? 0,
              availability: currentVariant?.availableForSale
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
              url: `${SITE_URL}/products/${product.handle}`,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              {
                '@type': 'ListItem',
                position: 2,
                name: product.title,
                item: `${SITE_URL}/products/${product.handle}`,
              },
            ],
          },
        ]
      : undefined,
  });

  if (!product) {
    return (
      <div className="page-width" style={{ padding: '60px 25px', textAlign: 'center' }}>
        <p>Loading product...</p>
      </div>
    );
  }

  const wished = has(product.handle);
  const images = product.images;
  const activeImg = images[activeImgIdx] || images[0];
  const price = currentVariant?.price ?? 0;
  const compareAt = currentVariant?.compareAtPrice;
  const isAvailable = currentVariant?.availableForSale ?? false;

  const handleAddToCart = () => {
    if (!isAvailable) return;
    add(product, selectedSize, 1);
  };

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <section className="rf-pdp page-width">
        <div className="rf-pdp__grid">
          {/* Desktop 2-Column Photo Grid (matches live redflame.in) */}
          <div className="rf-pdp__media-desktop">
            <div className={`rf-pdp__photo-grid${images.length === 1 ? ' is-single' : ''}`}>
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="rf-pdp__zoom-btn"
                  aria-label={`Zoom ${product.title} image ${idx + 1}`}
                  onClick={() => {
                    setActiveImgIdx(idx);
                    setZoomOpen(true);
                  }}
                >
                  <Img
                    src={img.url}
                    alt={img.alt || product.title}
                    defaultWidth={940}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Swiper Gallery + Horizontal Thumb Strip */}
          <div className="rf-pdp__media-mobile">
            <Swiper
              onSwiper={setMobileSwiper}
              onSlideChange={(s) => setActiveImgIdx(s.activeIndex)}
            >
              {images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <div
                    className="rf-pdp__mobile-slide"
                    onClick={() => {
                      setActiveImgIdx(idx);
                      setZoomOpen(true);
                    }}
                  >
                    <Img
                      src={img.url}
                      alt={img.alt || product.title}
                      defaultWidth={720}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {images.length > 1 && (
              <div className="rf-pdp__mobile-thumbs">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`rf-pdp__mobile-thumb${idx === activeImgIdx ? ' is-active' : ''}`}
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => {
                      setActiveImgIdx(idx);
                      mobileSwiper?.slideTo(idx);
                    }}
                  >
                    <Img src={img.url} alt="" defaultWidth={165} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Right Info Stack (exact live order) */}
          <div className="rf-pdp__info">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                {
                  label: product.productType || 'Collection',
                  href: `/collections/${product.collectionHandles[0] || 'all'}`,
                },
                { label: product.title },
              ]}
            />

            <div className="rf-pdp__title-row">
              <h1 className="product__title">{product.title}</h1>
              <button
                type="button"
                className={`rf-pdp__wish${wished ? ' is-wished' : ''}`}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={wished}
                onClick={() => toggle(product.handle)}
              >
                <Icon name="heart" size={20} fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="rf-pdp__price-wrap">
              <small className="inc-tax">MRP inclusive of all taxes</small>
              <Price
                price={price}
                compareAtPrice={compareAt}
                showCompareAt
                showSavings
                className="rf-pdp__price"
              />
            </div>

            <TrustBadges />

            <OfferBox offers={DEFAULT_OFFERS} />

            <ColourSiblings
              currentHandle={product.handle}
              currentColour={product.colour}
              siblings={product.colourSiblings}
            />

            <VariantPicker
              variants={product.variants}
              selectedSize={selectedSize}
              onSelect={setSelectedSize}
              onOpenSizeChart={() => setSizeChartOpen(true)}
            />

            <div className="rf-pdp__buy">
              <button
                type="button"
                className="rf-btn rf-btn--primary rf-btn--full rf-pdp__atc"
                disabled={!isAvailable}
                onClick={handleAddToCart}
              >
                <span>{isAvailable ? 'ADD TO CART' : 'SOLD OUT'}</span>
                <Icon name="cart" size={16} />
              </button>
            </div>

            <div className="rf-pdp__share-wrap">
              <button
                type="button"
                className="rf-pdp__share-toggle"
                onClick={() => setShareOpen((s) => !s)}
              >
                <Icon name="share" size={14} />
                <span>Share</span>
              </button>
              {shareOpen && (
                <div className="rf-pdp__share">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Facebook"
                  >
                    <Icon name="facebook" size={16} />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                  >
                    <Icon name="twitter" size={16} />
                  </a>
                  <a
                    href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Pinterest"
                  >
                    <Icon name="pinterest" size={16} />
                  </a>
                  <button type="button" onClick={handleCopy} aria-label="Copy link">
                    <Icon name="copy" size={16} />
                    {copied && <small className="rf-pdp__copied">Copied</small>}
                  </button>
                </div>
              )}
            </div>

            <Accordion
              items={[
                {
                  id: 'details',
                  title: 'Product Details',
                  content: (
                    <div
                      className="rf-pdp__desc"
                      dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                    />
                  ),
                },
                {
                  id: 'manufacturer',
                  title: 'Manufacturer Details',
                  content: <span className="mfg-details">{COMPANY_ADDRESS}</span>,
                },
              ]}
            />
          </div>
        </div>
      </section>

      <ReviewsSection productTitle={product.title} />
      <ProductRecommendations products={recs} />
      <TrustStrip />

      <SizeChartModal
        open={sizeChartOpen}
        type={product.sizeChartType}
        onClose={() => setSizeChartOpen(false)}
      />

      {zoomOpen && activeImg && (
        <div
          className="rf-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product image"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            className="rf-lightbox__close"
            aria-label="Close zoom"
            onClick={() => setZoomOpen(false)}
          >
            <Icon name="close" size={24} />
          </button>
          <Img
            src={activeImg.url}
            alt={activeImg.alt || product.title}
            defaultWidth={1066}
            className="rf-lightbox__img"
          />
        </div>
      )}
    </>
  );
}
