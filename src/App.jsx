import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import ScrollToTop from './components/ScrollToTop';
import SplashLoader from './components/SplashLoader';
import { PageTransition, ScrollProgressBar } from './components/MotionPrimitives';

// Dedicated Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RoutesPage from './pages/RoutesPage';
import VehiclesPage from './pages/VehiclesPage';
import TourPackagesPage from './pages/TourPackagesPage';
import ContactPage from './pages/ContactPage';
import BookingPage from './pages/BookingPage';

// Helper to gracefully migrate old hash URLs to clean URLs
function HashRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      const cleanPath = window.location.hash.replace(/^#/, '');
      navigate(cleanPath, { replace: true });
    }
  }, [navigate]);
  return null;
}

function AnimatedRoutes({ lang }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<HomePage lang={lang} />} />
          <Route path="/about" element={<AboutPage lang={lang} />} />
          <Route path="/routes" element={<RoutesPage lang={lang} />} />
          <Route path="/vehicles" element={<VehiclesPage lang={lang} />} />
          <Route path="/packages" element={<TourPackagesPage lang={lang} />} />
          <Route path="/contact" element={<ContactPage lang={lang} />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/booking" element={<BookingPage />} />
          {/* Fallback redirect */}
          <Route path="/calculator" element={<VehiclesPage lang={lang} />} />
          <Route path="*" element={<HomePage lang={lang} />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  const [lang] = useState('en');

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <HashRedirect />
        <SplashLoader />
        <ScrollToTop />
        <ScrollProgressBar />
        <div className="min-h-screen bg-ambient-mesh text-slate-800 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
          <Navbar />

          <main className="flex-grow">
            <AnimatedRoutes lang={lang} />
          </main>

          <Footer lang={lang} />
          <FloatingButtons />
        </div>
      </Router>
    </MotionConfig>
  );
}
