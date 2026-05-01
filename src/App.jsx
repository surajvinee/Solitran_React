import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import QuotePage from './pages/QuotePage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import { applySeo } from './seo/pageSeo.js';
import {
  useContactForm,
  useFadeAnimations,
  useHeroSlider,
  useNavbarScroll,
  useQuoteForm,
} from './hooks/usePageBehaviors.js';

const routes = {
  '/': HomePage,
  '/index.html': HomePage,
  '/about-us': AboutPage,
  '/about-us.html': AboutPage,
  '/services': ServicesPage,
  '/services.html': ServicesPage,
  '/contact-us': ContactPage,
  '/contact-us.html': ContactPage,
  '/quote': QuotePage,
  '/quote.html': QuotePage,
  '/terms': TermsPage,
  '/terms.html': TermsPage,
};

function normalizePath(pathname) {
  if (pathname.endsWith('/') && pathname !== '/') return pathname.slice(0, -1);
  return pathname;
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const Page = useMemo(() => routes[path] || HomePage, [path]);

  useEffect(() => {
    applySeo(path);
  }, [path]);

  useEffect(() => {
    const handleClick = (event) => {
      const link = event.target.closest('a');
      if (!link) return;

      const url = new URL(link.href);
      const isLocal = url.origin === window.location.origin;
      const isPage = routes[normalizePath(url.pathname)];
      if (!isLocal || !isPage || link.target) return;

      event.preventDefault();
      window.history.pushState({}, '', url.pathname);
      setPath(normalizePath(url.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    const handlePopState = () => setPath(normalizePath(window.location.pathname));
    document.addEventListener('click', handleClick);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useNavbarScroll();
  useFadeAnimations(path);
  useHeroSlider(path);
  useContactForm(path);
  useQuoteForm(path);

  return (
    <>
      <Navbar activePath={path} />
      <Page />
      <Footer />
    </>
  );
}
