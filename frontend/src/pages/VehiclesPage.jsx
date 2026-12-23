import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Plane, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ScrollFleetShowcase from '../components/ScrollFleetShowcase';
import PageSeoGuide from '../components/PageSeoGuide';
import { t } from '../data/translations';

export default function VehiclesPage({ lang, catalog }) {
  const tr = t(lang).pages;
  const { vehicles = [], business = {} } = catalog;
  const airportPackages = business.airportPackages || [];

  return (
    <div className="bg-ambient-mesh min-h-screen text-slate-800">
      <PageBanner
        title={tr.vehiclesTitle}
        subtitle="Low price Sedan taxi (Swift Dzire & Etios 4 seater), 7 seater Innova Crysta hire in Madurai, and 12 & 17 seater luxury Tempo Traveller rentals."
        badge="Zero Hidden Charges"
        bgImage="/images/hero/madurai_city_by_night.webp"
      />

      <ScrollFleetShowcase vehicles={vehicles} />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Fleet &amp; Multi-Day Rental Tariffs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
            Sedan Taxi, Innova Crysta &amp; Tempo Traveller Tariffs in Madurai
          </h2>
        </div>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((v) => (
            <div
              key={v.id}
              className={`premium-card bg-white rounded-3xl shadow-xl overflow-hidden border-2 flex flex-col justify-between transition-all hover:-translate-y-1 ${
                v.recommended ? 'border-amber-400 ring-2 ring-amber-400/20' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="relative h-52 bg-gradient-to-br from-amber-50 via-slate-50 to-amber-100/50 p-4 flex items-center justify-center border-b border-slate-100">
                  <span className="absolute top-3.5 left-3.5 text-[10px] font-black uppercase tracking-wider bg-slate-950 text-amber-400 px-3 py-1 rounded-full">
                    {v.category}
                  </span>
                  {v.recommended && (
                    <span className="absolute top-3.5 right-3.5 text-[10px] font-black uppercase bg-emerald-600 text-white px-3 py-1 rounded-full">
                      VIP Choice
                    </span>
                  )}
                  <img src={v.carPhoto} alt={v.name} className="max-h-40 object-contain hdr-car" />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-black text-slate-900">{v.name}</h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {v.seats} · {v.luggage} · {v.ac}
                      </p>
                      <p className="text-[11px] text-amber-800 font-medium mt-1">
                        {v.id === 'dzire'
                          ? 'Low price 4 seater Dzire taxi in Madurai for Chennai & Kodaikanal trips.'
                          : v.id === 'etios'
                          ? 'Spacious Etios taxi booking in Madurai for Sedan outstation & airport drops.'
                          : v.id === 'innova-crysta'
                          ? 'VIP 7 seater Innova Crysta hire in Madurai for Tamil Nadu & Rameswaram tours.'
                          : v.id === 'innova'
                          ? '7 seater Innova taxi in Madurai for comfortable family pilgrimage circuits.'
                          : v.id === 'tempo-12'
                          ? '12 seater luxury Tempo Traveller on rent in Madurai for family & Rameswaram tours.'
                          : v.id === 'tempo-18'
                          ? '17/18 seater Tempo Traveller hire in Madurai for marriage & large group tours.'
                          : 'Family SUV cab booking in Madurai for hill stations & temple tours.'}
                      </p>
                    </div>
                    <span className="text-lg font-black text-amber-600 shrink-0">{v.price}</span>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-4 space-y-2 text-xs border border-slate-100">
                    <div className="font-black text-slate-800 uppercase text-[10px] tracking-wider">
                      Outstation Tariff
                    </div>
                    <div className="flex justify-between"><span>Round Trip:</span><strong>{v.outstation?.rate}</strong></div>
                    <div className="flex justify-between"><span>One-Way Drop:</span><strong>{v.outstation?.oneWay}</strong></div>
                    <div className="flex justify-between"><span>Min. Running:</span><strong>{v.outstation?.minKm}</strong></div>
                    <div className="flex justify-between"><span>Driver Batta:</span><strong>{v.outstation?.driverBatta}</strong></div>
                  </div>

                  <div className="bg-amber-50/70 rounded-2xl p-4 space-y-1.5 text-xs border border-amber-200/60">
                    <div className="font-black text-amber-900 uppercase text-[10px] tracking-wider">
                      4-5 Day Package Rental
                    </div>
                    <div className="flex justify-between"><span>Day Rent:</span><strong>{v.dayRental?.perDay}</strong></div>
                    <div className="flex justify-between"><span>Running Km:</span><strong>{v.dayRental?.runningKm}</strong></div>
                  </div>

                  <ul className="space-y-1.5">
                    {v.features.map((f) => (
                      <li key={f} className="text-xs text-slate-600 flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  to={`/book?vehicleId=${v.id}`}
                  className="block w-full py-3.5 rounded-xl bg-slate-950 hover:bg-amber-400 hover:text-slate-950 text-white font-black text-xs text-center transition-colors"
                >
                  Book {v.name} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {airportPackages.length > 0 && (
        <section className="py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-black text-slate-900 text-center mb-8 flex items-center justify-center space-x-2">
            <Plane className="w-6 h-6 text-amber-500" />
            <span>Madurai Airport to Hotel &amp; Meenakshi Temple Taxi Transfers</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {airportPackages.map((ap) => (
              <div key={ap.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-black text-slate-900">{ap.name}</h4>
                    <span className="text-2xl font-black text-amber-600">₹{ap.baseFare}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-500 mb-4">
                    {ap.carType} · {ap.hours} Hrs / {ap.allowedKm} Km
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700 mb-4">
                    {ap.features.map((f) => (
                      <li key={f} className="flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-[11px] text-slate-500">
                    Extra km: {ap.extraKm} · Extra hr: {ap.extraHour}
                  </div>
                </div>
                <Link
                  to="/book?tripType=airport"
                  className="mt-5 block w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs text-center"
                >
                  Book Airport Transfer →
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <PageSeoGuide page="vehicles" />
    </div>
  );
}
