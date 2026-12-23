import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Car, Check, ChevronLeft, ChevronRight, Luggage, Snowflake, Users } from 'lucide-react';

const parseNum = (val) => parseInt(String(val).replace(/[^\d]/g, ''), 10) || 0;

export default function HomeFleetSection({ vehicles = [] }) {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || vehicles.length <= 1) return undefined;
    const t = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % vehicles.length);
    }, 4500);
    return () => clearInterval(t);
  }, [paused, inView, vehicles.length]);

  if (vehicles.length === 0) return null;

  const active = vehicles[activeIdx] || vehicles[0];
  const seatsNum = parseNum(String(active.seatsCount).split('-').pop());
  const bagsNum = parseNum(active.bagsCount);
  const rateNum = parseNum(active.price);

  const prev = () => setActiveIdx((i) => (i - 1 + vehicles.length) % vehicles.length);
  const next = () => setActiveIdx((i) => (i + 1) % vehicles.length);

  return (
    <section
      ref={sectionRef}
      className="py-16 bg-slate-950 text-white relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-no-rv="1"
    >
      {/* Ambient radial lighting (pure gradient, zero blur filter lag) */}
      <div
        className="absolute -top-24 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.16) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-400">
              Sedan Taxi • Innova Crysta • 12 &amp; 17 Seater Tempo Traveller
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-1">
              Pick Your Perfect Ride in Madurai
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              Book a low price 4 seater Sedan taxi (Dzire or Etios), 7 seater Innova Crysta hire in
              Madurai, or luxury 12 &amp; 17 seater Tempo Traveller on rent for Tamil Nadu family
              tours and marriages.
            </p>
          </div>
          <Link
            to="/vehicles"
            className="inline-flex items-center space-x-1.5 text-sm font-black text-amber-400 hover:text-amber-300"
          >
            <span>Compare All Vehicles &amp; Tariffs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Interactive Animated Spotlight Stage */}
        <div className="relative rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-slate-950 to-slate-900/95 p-6 sm:p-10 shadow-2xl overflow-hidden mb-8">
          {/* Giant animated background watermark */}
          <div
            key={active.category + active.id}
            className="pointer-events-none select-none absolute inset-x-0 top-6 text-center text-5xl sm:text-8xl lg:text-9xl font-black uppercase tracking-widest text-white/[0.04] transition-all duration-500"
          >
            {active.category}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left: Car Spotlight with animated glow & glide */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[260px] sm:min-h-[320px]">
              <div
                className="absolute w-80 h-48 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.28) 0%, transparent 72%)' }}
              />
              <img
                key={active.id}
                src={active.carPhoto}
                alt={active.name}
                loading="lazy"
                decoding="async"
                className="relative z-10 max-h-64 sm:max-h-72 w-auto object-contain hdr-car animate-float transition-all duration-500"
              />
              <div
                className="w-64 h-4 rounded-full -mt-2 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse, rgba(0,0,0,0.65) 0%, transparent 75%)' }}
              />

              <div className="flex items-center space-x-3 mt-5">
                <button
                  type="button"
                  onClick={prev}
                  className="p-2.5 rounded-full bg-slate-800 hover:bg-amber-400 hover:text-slate-950 transition-colors cursor-pointer"
                  aria-label="Previous vehicle"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center space-x-1.5">
                  {vehicles.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={v.name}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeIdx ? 'w-7 bg-amber-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={next}
                  className="p-2.5 rounded-full bg-slate-800 hover:bg-amber-400 hover:text-slate-950 transition-colors cursor-pointer"
                  aria-label="Next vehicle"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Live Animated Spec Bars & Features */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-black uppercase tracking-wider">
                  {active.category}
                </span>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Round Trip Starting</span>
                  <span className="text-3xl font-black text-amber-400">{active.price}</span>
                </div>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">{active.name}</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {active.id === 'dzire' || active.id === 'etios'
                    ? `Low price 4 seater Sedan taxi in Madurai for Madurai to Chennai & Kodaikanal trips · ${active.outstation?.oneWay}`
                    : active.id === 'innova-crysta' || active.id === 'innova'
                    ? `7 seater Innova Crysta hire in Madurai for airport taxi & Tamil Nadu tours · ${active.outstation?.oneWay}`
                    : active.id === 'tempo-12' || active.id === 'tempo-18'
                    ? `Luxury Tempo Traveller on rent in Madurai for family tour & marriage · ${active.outstation?.oneWay}`
                    : `${active.outstation?.oneWay} · Min ${active.outstation?.minKm} · Driver Batta ${active.outstation?.driverBatta}`}
                </p>
              </div>

              {/* Animated Meter Bars */}
              <div className="space-y-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="flex items-center space-x-1.5 text-slate-300">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      <span>Passenger Capacity</span>
                    </span>
                    <span className="text-amber-400">{active.seatsCount}</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, Math.max(18, (seatsNum / 18) * 100))}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="flex items-center space-x-1.5 text-slate-300">
                      <Luggage className="w-3.5 h-3.5 text-amber-400" />
                      <span>Luggage Space</span>
                    </span>
                    <span className="text-amber-400">{active.bagsCount}</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-300 rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, Math.max(20, (bagsNum / 15) * 100))}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="flex items-center space-x-1.5 text-slate-300">
                      <Snowflake className="w-3.5 h-3.5 text-amber-400" />
                      <span>Climate &amp; Tariff</span>
                    </span>
                    <span className="text-amber-400">
                      {active.ac} · {active.price}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-indigo-400 rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, Math.max(25, (rateNum / 30) * 100))}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {active.features.map((feat) => (
                  <span
                    key={feat}
                    className="inline-flex items-center space-x-1.5 text-xs bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-full text-slate-200"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to={`/book?vehicleId=${active.id}`}
                  className="hx-shine px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-sm flex items-center space-x-2 shadow-lg"
                >
                  <Car className="w-4 h-4" />
                  <span>Book {active.name} Now →</span>
                </Link>
                <Link
                  to="/vehicles"
                  className="px-5 py-3.5 rounded-xl border border-slate-700 hover:border-amber-400 text-slate-200 font-bold text-sm"
                >
                  Full Tariff Table
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Fleet Selector Dock */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {vehicles.map((v, idx) => {
            const isSel = idx === activeIdx;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group text-left p-3 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isSel
                    ? 'bg-gradient-to-b from-amber-400/20 to-slate-900 border-amber-400 shadow-lg -translate-y-1'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-600 hover:-translate-y-0.5'
                }`}
              >
                <div className="h-14 flex items-center justify-center mb-2">
                  <img
                    src={v.carPhoto}
                    alt={v.name}
                    loading="lazy"
                    decoding="async"
                    className={`max-h-12 object-contain transition-transform duration-300 ${
                      isSel ? 'scale-110' : 'group-hover:scale-105 opacity-80 group-hover:opacity-100'
                    }`}
                  />
                </div>
                <div className="text-[11px] font-black text-white truncate">{v.name}</div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[10px] text-slate-400">{v.seatsCount}</span>
                  <span className="text-[11px] font-black text-amber-400">{v.price}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
