import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Clock, MapPin, ShieldCheck, Star, UserCheck } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ScrollCarJourney from '../components/ScrollCarJourney';
import HomeFleetSection from '../components/HomeFleetSection';
import RouteImageSlider from '../components/RouteImageSlider';
import SeoSection from '../components/SeoSection';
import { t } from '../data/translations';

const HINDI_PKG_TITLES = {
  'madurai-local': 'मदुरै हेरिटेज टूर',
  'rameswaram-tour': 'रामेश्वरम पवित्र तीर्थ यात्रा',
  'kodaikanal-tour': 'कोडइकनाल हिल स्टेशन टूर',
  'kanyakumari-tour': 'कन्याकुमारी संगम टूर',
  'coimbatore-isha': 'कोयंबटूर ईशा योग टूर',
  'pondicherry-tour': 'पांडिचेरी फ्रेंच हेरिटेज टूर'
};

export default function HomePage({ lang, catalog }) {
  const { vehicles = [], routes = [], packages = [] } = catalog;
  const tr = t(lang).home;

  return (
    <div className="bg-ambient-mesh min-h-screen text-slate-800">
      <HeroSection lang={lang} vehicles={vehicles} />

      <ScrollCarJourney />

      {/* 4 Trust Pillars */}
      <section className="py-10 bg-white/85 backdrop-blur-md border-y border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="premium-card bg-gradient-to-br from-amber-500/10 via-amber-50/50 to-white border-2 border-amber-200/80 rounded-2xl p-5 flex items-center space-x-4 shadow-sm hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center shrink-0 text-slate-950 shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900">Best Taxi Service in Madurai</h4>
                <p className="text-xs text-amber-900/80 font-semibold">Transparent Madurai tour cab price with zero hidden charges</p>
              </div>
            </div>

            <div className="premium-card bg-gradient-to-br from-emerald-500/10 via-emerald-50/50 to-white border-2 border-emerald-200/80 rounded-2xl p-5 flex items-center space-x-4 shadow-sm hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shrink-0 text-white shadow-md">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900">24 Hours Taxi in Madurai</h4>
                <p className="text-xs text-emerald-900/80 font-semibold">Punctual Madurai Airport to Hotel &amp; Meenakshi Temple taxi</p>
              </div>
            </div>

            <div className="premium-card bg-gradient-to-br from-blue-500/10 via-blue-50/50 to-white border-2 border-blue-200/80 rounded-2xl p-5 flex items-center space-x-4 shadow-sm hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shrink-0 text-white shadow-md">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900">Hindi Speaking Driver in Madurai</h4>
                <p className="text-xs text-blue-900/80 font-semibold">Trusted Madurai taxi for North Indian tourists &amp; families</p>
              </div>
            </div>

            <div className="premium-card bg-gradient-to-br from-purple-500/10 via-purple-50/50 to-white border-2 border-purple-200/80 rounded-2xl p-5 flex items-center space-x-4 shadow-sm hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center shrink-0 text-white shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900">Sedan, Innova Crysta &amp; Tempo</h4>
                <p className="text-xs text-purple-900/80 font-semibold">Dzire, Etios, 7 seater Innova &amp; 12/17 seater Tempo Traveller</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Routes Preview */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-600">
              {tr.routesKicker}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
              {tr.routesTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
              Compare Madurai to Rameswaram cab price, Madurai to Kanyakumari taxi, Madurai to
              Kodaikanal sedan taxi price, and Madurai to Chennai one way taxi tariffs.
            </p>
          </div>
          <Link
            to="/routes"
            className="inline-flex items-center space-x-1.5 text-sm font-black text-amber-600 hover:text-amber-500"
          >
            <span>View All {routes.length} Routes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {routes.slice(0, 4).map((r, idx) => (
            <div
              key={r.id}
              className="premium-card bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden hover:border-amber-400 hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative">
                  <RouteImageSlider route={r} heightClass="h-44" staggerMs={idx * 650} />
                  <div className="absolute bottom-3 left-3 text-white pointer-events-none">
                    <div className="text-xs font-bold text-amber-400">{r.distance} · {r.duration}</div>
                    <div className="text-lg font-black">{r.from} → {r.to}</div>
                  </div>
                </div>
                <div className="p-4 space-y-2 text-xs">
                  <div className="flex justify-between font-semibold text-slate-600">
                    <span>Sedan Starting</span>
                    <span className="font-black text-slate-900 text-sm">{r.sedanPrice}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-slate-600">
                    <span>SUV / Ertiga</span>
                    <span className="font-bold text-slate-800">{r.suvPrice}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-2">
                    {r.highlights.slice(0, 2).map((h) => (
                      <span key={h} className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-semibold text-[11px]">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4 pt-0">
                <Link
                  to={`/book?to=${encodeURIComponent(r.to)}`}
                  className="block w-full text-center py-2.5 rounded-xl bg-slate-900 hover:bg-amber-400 hover:text-slate-950 text-white font-black text-xs transition-colors"
                >
                  Book {r.to} Cab →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Animated Fleet Showcase */}
      <HomeFleetSection vehicles={vehicles} />

      {/* Tour Packages Preview */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-600">
              {tr.packagesKicker}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
              {tr.packagesTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
              Curated Madurai temple tour taxi, Madurai Rameswaram tour package, Tamil Nadu tour
              package taxi &amp; South India tour cab booking with optional Hindi speaking driver.
            </p>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center space-x-1.5 text-sm font-black text-amber-600 hover:text-amber-500"
          >
            <span>Explore All Packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {packages.slice(0, 3).map((pkg) => (
            <div
              key={pkg.id}
              className="premium-card bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all"
            >
              <div>
                <div className="relative h-48">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover hdr-photo"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/85 text-amber-400 text-[11px] font-black px-3 py-1 rounded-full">
                    {pkg.duration}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/95 text-slate-900 text-xs font-black px-2.5 py-1 rounded-full flex items-center space-x-1">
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
                  <h3 className="text-lg font-black text-slate-900">{pkg.title}</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{pkg.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {pkg.places.slice(0, 3).map((pl) => (
                      <span key={pl} className="text-[11px] px-2 py-0.5 bg-slate-100 rounded-md font-medium text-slate-700 flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-amber-500" />
                        <span>{pl}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold block">Starting From</span>
                  <span className="text-xl font-black text-slate-900">{pkg.price}</span>
                </div>
                <Link
                  to={`/book?package=${encodeURIComponent(pkg.title)}`}
                  className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs"
                >
                  Book Tour →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SeoSection />
    </div>
  );
}
