import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Car, ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/constants';
import { LANGUAGES, t } from '../data/translations';

export default function Navbar({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const tr = t(lang).nav;
  const activeLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  const navItems = [
    { name: tr.home, path: '/' },
    { name: tr.about, path: '/about' },
    { name: tr.routes, path: '/routes' },
    { name: tr.vehicles, path: '/vehicles' },
    { name: tr.packages, path: '/packages' },
    { name: tr.contact, path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          <Link to="/" className="min-w-0 flex items-center space-x-2 sm:space-x-3 group">
            <img
              src="/images/logo/logo_emblem_navbar.webp"
              alt="Tours and Travels in Madurai"
              className="h-10 sm:h-12 w-auto object-contain rounded-xl shrink-0 group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight min-w-0">
              <div className="font-display text-sm sm:text-lg font-bold text-slate-900 tracking-tight truncate">
                Tours &amp; Travels
              </div>
              <div className="flex items-center space-x-1.5 text-[11px] sm:text-xs">
                <span className="font-black text-amber-500 truncate">in Madurai</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="hidden sm:inline text-[10px] font-bold text-slate-500">
                  Travel with Trust
                </span>
              </div>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center space-x-6 whitespace-nowrap">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-bold transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-amber-400 after:transition-all ${
                    isActive
                      ? 'text-amber-600 after:w-full font-black'
                      : 'text-slate-700 hover:text-amber-500 after:w-0 hover:after:w-full'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-3 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-amber-400 text-xs font-bold text-slate-800 flex items-center space-x-1.5 bg-slate-50 hover:bg-amber-50 transition-colors cursor-pointer"
                aria-label="Select Language"
              >
                <Globe className="w-4 h-4 text-amber-500" />
                <span>{activeLang.short}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-500 transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-44 max-h-48 overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-xl py-1.5 z-50">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLang(item.code);
                        setLangOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-xs font-bold flex items-center justify-between cursor-pointer ${
                        lang === item.code
                          ? 'bg-amber-50 text-amber-700 font-black'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{item.label}</span>
                      {lang === item.code && <span className="w-2 h-2 rounded-full bg-amber-500" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/book"
              className="hx-shine bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black px-5 py-2.5 rounded-xl shadow-md flex items-center space-x-2 text-sm transition-all active:scale-95 hover:shadow-lg"
            >
              <Car className="w-4 h-4" />
              <span>{tr.bookCab}</span>
            </Link>
          </div>

          {/* Mobile Right Controls (Always Visible & Compact) */}
          <div className="lg:hidden flex items-center space-x-1.5 shrink-0">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              aria-label="Language"
              className="px-2 py-1.5 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-700 bg-slate-50"
            >
              {LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.short}
                </option>
              ))}
            </select>

            <Link
              to="/book"
              className="bg-amber-400 text-slate-950 px-2.5 py-1.5 rounded-lg text-[11px] font-black flex items-center space-x-1 shadow-sm"
            >
              <Car className="w-3.5 h-3.5" />
              <span>Book</span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded-lg bg-slate-900 text-amber-400 hover:bg-slate-800 border border-slate-800 shadow-sm cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Full Mobile Drawer */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-2 shadow-2xl">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                  isActive ? 'bg-amber-50 text-amber-600' : 'text-slate-800 hover:bg-slate-50'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-slate-200 flex flex-col space-y-2">
            <Link
              to="/book"
              onClick={() => setOpen(false)}
              className="w-full flex items-center justify-center space-x-2 bg-amber-400 text-slate-950 font-black py-3 rounded-xl shadow"
            >
              <Car className="w-4 h-4" />
              <span>{tr.bookCab}</span>
            </Link>
            <a
              href={`tel:+${BUSINESS_INFO.whatsapp}`}
              className="w-full flex items-center justify-center space-x-2 bg-slate-900 text-amber-400 font-black py-3 rounded-xl shadow"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
