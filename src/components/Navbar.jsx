import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Menu, X, Car } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { PHONE_NUMBER, PHONE_NUMBER_RAW } from '../data/taxiData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Home -> About Us -> Routes -> Vehicles & Tariff -> Tour Packages -> Contact
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Routes', path: '/routes' },
    { name: 'Vehicles & Tariff', path: '/vehicles' },
    { name: 'Tour Packages', path: '/packages' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-lg border-amber-200/80 shadow-md'
          : 'bg-white/95 backdrop-blur-md border-slate-200/80 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo - strictly on one line, never shrinks */}
          <Link to="/" className="shrink-0 flex items-center mr-4 group">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <BrandLogo />
            </motion.div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-7 whitespace-nowrap">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-bold transition-colors py-1.5 relative ${
                    isActive
                      ? 'text-amber-500 font-black'
                      : 'text-slate-700 hover:text-amber-500'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Compact Nav for Laptops (lg to xl) */}
          <nav className="hidden lg:flex xl:hidden items-center space-x-4 whitespace-nowrap">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-xs font-bold transition-colors py-1 relative ${
                    isActive ? 'text-amber-500 font-black' : 'text-slate-700 hover:text-amber-500'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-compact-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Dedicated Book a Cab CTA Button */}
          <div className="hidden lg:flex items-center">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                to="/book"
                className="btn-shine bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black px-5 py-2.5 rounded-xl shadow-md flex items-center space-x-2 text-sm transition-shadow hover:shadow-lg"
              >
                <Car className="w-4 h-4 fill-slate-950" />
                <span>Book a Cab</span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center space-x-2">
            <motion.div whileTap={{ scale: 0.94 }}>
              <Link
                to="/book"
                className="bg-amber-400 text-slate-950 px-3.5 py-2 rounded-xl text-xs font-black flex items-center space-x-1 shadow-sm"
              >
                <Car className="w-3.5 h-3.5 fill-slate-950" />
                <span>Book</span>
              </Link>
            </motion.div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-b border-slate-200 shadow-xl"
          >
            <div className="px-4 pt-3 pb-6 space-y-2.5">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2.5 rounded-xl text-base font-bold transition-colors ${
                        isActive ? 'bg-amber-50 text-amber-600' : 'text-slate-800 hover:bg-slate-50'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}

              <div className="pt-2 border-t border-slate-200 flex flex-col space-y-2">
                <Link
                  to="/book"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black py-3.5 rounded-xl shadow"
                >
                  <Car className="w-4 h-4 fill-slate-950" />
                  <span>Book a Cab Online</span>
                </Link>
                <a
                  href={`tel:${PHONE_NUMBER_RAW}`}
                  className="w-full flex items-center justify-center space-x-2 bg-slate-900 text-amber-400 font-black py-3.5 rounded-xl shadow"
                >
                  <Phone className="w-4 h-4 fill-amber-400" />
                  <span>Call {PHONE_NUMBER}</span>
                </a>
                <a
                  href={`https://wa.me/${PHONE_NUMBER_RAW}?text=Hi%20Tours%20and%20Travels%20in%20Madurai,%20I%20want%20to%20book%20a%20cab`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl shadow"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
