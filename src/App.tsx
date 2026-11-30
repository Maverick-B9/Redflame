import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import BackToTop from './components/BackToTop';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Collection from './pages/Collection';
import CollectionsList from './pages/CollectionsList';
import ProductPage from './pages/Product';
import Cart from './pages/Cart';
import Search from './pages/Search';
import Blog from './pages/Blog';
import Article from './pages/Article';
import Page from './pages/Page';
import ContactPage from './pages/ContactPage';
import HtmlSitemap from './pages/HtmlSitemap';
import Account from './pages/Account';
import GiftCard from './pages/GiftCard';
import NotFound from './pages/NotFound';

function ScrollTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <AnnouncementBar />
      <Header />
      <main id="MainContent">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<CollectionsList />} />
          <Route path="/collections/regular/corduroy" element={<Navigate to="/collections/red-flame-corduroy" replace />} />
          <Route path="/collections/:handle" element={<Collection />} />
          <Route path="/products/:handle" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/search" element={<Search />} />
          <Route path="/blogs/post" element={<Blog />} />
          <Route path="/blogs/post/:slug" element={<Article />} />
          <Route path="/pages/contact" element={<ContactPage />} />
          <Route path="/pages/contact-us" element={<ContactPage />} />
          <Route path="/pages/htmlsitemap" element={<HtmlSitemap />} />
          <Route path="/pages/:slug" element={<Page />} />
          <Route path="/account/*" element={<Account />} />
          <Route path="/gift_cards" element={<GiftCard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
