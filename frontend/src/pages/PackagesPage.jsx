import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Star } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ScrollPackagesStrip from '../components/ScrollPackagesStrip';
import PageSeoGuide from '../components/PageSeoGuide';
import { BUSINESS_INFO } from '../data/constants';
import { t } from '../data/translations';

const HINDI_PKG_TITLES = {
  'madurai-local': 'मदुरै हेरिटेज टूर',
  'rameswaram-tour': 'रामेश्वरम पवित्र तीर्थ यात्रा',
  'kodaikanal-tour': 'कोडइकनाल हिल स्टेशन टूर',
  'kanyakumari-tour': 'कन्याकुमारी संगम टूर',
  'coimbatore-isha': 'कोयंबटूर ईशा योग टूर',
  'pondicherry-tour': 'पांडिचेरी फ्रेंच हेरिटेज टूर'
};

export default function PackagesPage({ lang, catalog }) {
  const tr = t(lang).pages;
  const { packages = [] } = catalog;
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Temple Tours', 'Hill Stations', 'Heritage Places'];
  const filtered = category === 'All' ? packages : packages.filter((p) => p.category === category);

  const openPkgWhatsApp = (pkg) => {
    const msg = `Hi Tours and Travels in Madurai, I am interested in the *${pkg.title}* (${pkg.duration} - ${pkg.price}). Please share itinerary & cab options.`;
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="bg-ambient-mesh min-h-screen text-slate-800">
      <PageBanner
        title={tr.packagesTitle}
        subtitle="Madurai temple tour taxi, Madurai Rameswaram tour package, Tamil Nadu tour package taxi & South India tour cab booking with optional Hindi speaking driver for families."
        badge="Best Holiday Deals"
        bgImage="/images/hero/meenakshi_amman_temple.webp"
      />

      <ScrollPackagesStrip packages={packages} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                category === cat
                  ? 'bg-slate-950 text-amber-400 shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-amber-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((pkg) => (
            <div
              key={pkg.id}
              className="premium-card bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden flex flex-col justify-between hover:border-amber-400 transition-all"
            >
              <div>
                <div className="relative h-52">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover hdr-photo" />
                  <div className="absolute top-3 left-3 bg-slate-950/90 text-amber-400 text-[11px] font-black px-3 py-1 rounded-full">
                    {pkg.duration}
                  </div>
                  {pkg.badge && (
                    <div className="absolute bottom-3 left-3 bg-amber-400 text-slate-950 text-[11px] font-black px-3 py-1 rounded-full">
                      {pkg.badge}
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-white text-slate-900 text-xs font-black px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{pkg.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  {lang === 'ta' && pkg.tamilTitle && (
                    <div className="text-xs font-bold text-amber-700 mb-1">{pkg.tamilTitle}</div>
                  )}
                  {lang === 'hi' && HINDI_PKG_TITLES[pkg.id] && (
                    <div className="text-xs font-bold text-amber-700 mb-1">{HINDI_PKG_TITLES[pkg.id]}</div>
                  )}
                  <h3 className="text-xl font-black text-slate-900">{pkg.title}</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {pkg.desc} Available in low price Sedan, 7 seater Innova Crysta &amp; 12/17 seater
                    Tempo Traveller with Hindi speaking driver on request.
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="text-[11px] font-black uppercase text-slate-400 mb-2">
                      Places Covered
                    </div>
                    <ul className="space-y-1.5">
                      {pkg.places.map((pl) => (
                        <li key={pl} className="text-xs text-slate-700 flex items-center space-x-2">
                          <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{pl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Starts At</span>
                  <span className="text-2xl font-black text-slate-900">{pkg.price}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Link
                    to={`/book?package=${encodeURIComponent(pkg.title)}`}
                    className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-400 font-black text-xs"
                  >
                    Book Now →
                  </Link>
                  <button
                    type="button"
                    onClick={() => openPkgWhatsApp(pkg)}
                    className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                    title="WhatsApp Package Details"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <PageSeoGuide page="packages" />
    </div>
  );
}
