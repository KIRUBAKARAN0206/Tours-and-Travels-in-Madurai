import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import BrandIntro from './components/BrandIntro';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RoutesPage from './pages/RoutesPage';
import VehiclesPage from './pages/VehiclesPage';
import PackagesPage from './pages/PackagesPage';
import BookPage from './pages/BookPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import { api } from './services/api';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [catalog, setCatalog] = useState({
    business: {},
    vehicles: [],
    routes: [],
    packages: [],
    reviews: []
  });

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
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </BrowserRouter>
  );
}
