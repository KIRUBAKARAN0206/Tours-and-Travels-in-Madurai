import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import BrandIntro from './components/BrandIntro';
import HomePage from './pages/HomePage';
import { DEFAULT_CATALOG } from './data/catalogFallback';
import { api } from './services/api';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const RoutesPage = lazy(() => import('./pages/RoutesPage'));
const VehiclesPage = lazy(() => import('./pages/VehiclesPage'));
const PackagesPage = lazy(() => import('./pages/PackagesPage'));
const BookPage = lazy(() => import('./pages/BookPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [catalog, setCatalog] = useState(DEFAULT_CATALOG);

  const refreshCatalog = useCallback(() => {
    api
      .getCatalog()
      .then((data) => setCatalog(data))
      .catch((err) => console.error('Failed to load catalog:', err));
  }, []);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

  return (
    <BrowserRouter>
      <BrandIntro />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar lang={lang} setLang={setLang} />
        <main className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
                <div className="w-10 h-10 rounded-full border-4 border-amber-400 border-t-transparent animate-spin" />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage lang={lang} catalog={catalog} refreshCatalog={refreshCatalog} />} />
              <Route path="/about" element={<AboutPage lang={lang} />} />
              <Route path="/routes" element={<RoutesPage lang={lang} catalog={catalog} />} />
              <Route path="/vehicles" element={<VehiclesPage lang={lang} catalog={catalog} />} />
              <Route path="/calculator" element={<VehiclesPage lang={lang} catalog={catalog} />} />
              <Route path="/packages" element={<PackagesPage lang={lang} catalog={catalog} />} />
              <Route path="/book" element={<BookPage catalog={catalog} />} />
              <Route path="/booking" element={<BookPage catalog={catalog} />} />
              <Route path="/contact" element={<ContactPage lang={lang} />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="*" element={<HomePage lang={lang} catalog={catalog} refreshCatalog={refreshCatalog} />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </BrowserRouter>
  );
}
