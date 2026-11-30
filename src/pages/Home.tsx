import { getNewArrivalProducts } from '../api';
import InstagramGrid from '../components/InstagramGrid';
import NewArrivalTabs from '../components/NewArrivalTabs';
import ShopByCategory from '../components/ShopByCategory';
import Slideshow from '../components/Slideshow';
import TrustStrip from '../components/TrustStrip';
import { DESKTOP_HERO_SLIDES, MOBILE_HERO_SLIDES, SITE_URL } from '../data';
import { useData, useDocumentMeta } from '../hooks';

export default function Home() {
  const newArrivals = useData(() => getNewArrivalProducts(), []) ?? [];

  useDocumentMeta({
    title: 'Red Flame | Shop Men Clothing & Accessories Online in India',
    description:
      "RedFlame – Your go-to fashion destination for premium men's clothing. Shop trendy shirts, stylish casuals & timeless formals. Elevate your style today!",
    canonical: SITE_URL,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Red Flame',
        url: SITE_URL,
        sameAs: [
          'https://www.instagram.com/redflame_india/',
          'https://www.facebook.com/houseofstori',
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Red Flame',
        url: SITE_URL,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  });

  return (
    <>
      <Slideshow
        slides={DESKTOP_HERO_SLIDES}
        autoplay
        duration={4}
        visibleAt="desktop"
      />
      <Slideshow
        slides={MOBILE_HERO_SLIDES}
        autoplay={false}
        duration={5}
        visibleAt="mobile"
      />
      <ShopByCategory />
      <NewArrivalTabs products={newArrivals} />
      <InstagramGrid />
      <TrustStrip />
    </>
  );
}
