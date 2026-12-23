import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Search } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import AnimatedRouteMap from '../components/AnimatedRouteMap';
import RouteImageSlider from '../components/RouteImageSlider';
import PageSeoGuide from '../components/PageSeoGuide';
import { BUSINESS_INFO } from '../data/constants';
import { t } from '../data/translations';

export default function RoutesPage({ lang, catalog }) {
  const tr = t(lang).pages;
  const { routes = [] } = catalog;
  const [query, setQuery] = useState('');

  const filtered = routes.filter(
    (r) =>
      r.to.toLowerCase().includes(query.toLowerCase()) ||
      r.from.toLowerCase().includes(query.toLowerCase()) ||
      r.highlights.some((h) => h.toLowerCase().includes(query.toLowerCase()))
  );

  const openWhatsAppRoute = (route) => {
    const text = `*Booking Request - Tours and Travels in Madurai*
Route: ${route.from} to ${route.to}
Distance: ${route.distance} (~${route.duration})
Starting Fare: ${route.price}
Sedan: ${route.sedanPrice} | SUV: ${route.suvPrice} | Innova: ${route.innovaPrice}
Please confirm cab availability.`;
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-ambient-mesh min-h-screen text-slate-800">
      <PageBanner
        title={tr.routesTitle}
        subtitle="Madurai to Rameswaram taxi, Madurai to Kanyakumari taxi, Madurai to Kodaikanal taxi, Madurai to Trichy taxi & Madurai to Chennai one way taxi with transparent cab prices."
        badge="Direct Intercity Cabs"
        bgImage="/images/hero/madurai_skyline.webp"
      />

      <AnimatedRouteMap routes={routes} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-xl mx-auto mb-12 relative">
          <Search className="w-5 h-5 text-amber-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination (e.g. Rameswaram, Chennai, Bangalore)..."
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-2xl text-sm font-bold text-slate-900 shadow-sm focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((r, idx) => (
            <div
              key={r.id}
              className="premium-card bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden hover:border-amber-400 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative">
                  <RouteImageSlider route={r} heightClass="h-48" staggerMs={idx * 450} />
                  {r.popular && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black pointer-events-none">
                      Popular Route
                    </span>
                  )}
                  <div className="absolute bottom-3 left-4 text-white pointer-events-none">
                    <div className="text-xl font-black">{r.from} → {r.to}</div>
                    <div className="text-xs text-slate-200 flex items-center space-x-3 mt-1">
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>{r.distance}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span>{r.duration}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase">Sedan</div>
                      <div className="text-sm font-black text-slate-900">{r.sedanPrice}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase">SUV</div>
                      <div className="text-sm font-black text-slate-900">{r.suvPrice}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase">Innova</div>
                      <div className="text-sm font-black text-slate-900">{r.innovaPrice}</div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Book <strong>{r.from} to {r.to} taxi</strong> with transparent cab price in 4
                    seater Sedan (Dzire/Etios), 7 seater Innova Crysta &amp; 12/17 seater Tempo
                    Traveller.
                  </p>

                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400 mb-1.5">
                      Key Stops &amp; Drops
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {r.highlights.map((h) => (
                        <span key={h} className="text-[11px] px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 flex gap-2">
                <Link
                  to={`/book?to=${encodeURIComponent(r.to)}`}
                  className="flex-1 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-400 font-black text-xs text-center"
                >
                  Book Online →
                </Link>
                <button
                  type="button"
                  onClick={() => openWhatsAppRoute(r)}
                  className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center cursor-pointer"
                  title="Book via WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <PageSeoGuide page="routes" />
    </div>
  );
}
