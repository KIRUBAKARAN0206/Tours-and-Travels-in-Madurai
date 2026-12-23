import React, { useEffect } from 'react';
import { FileCheck2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { BUSINESS_INFO } from '../data/constants';

export default function TermsPage() {
  useEffect(() => {
    document.title = 'Terms & Conditions | Tours and Travels in Madurai';
  }, []);

  const clauses = [
    {
      title: '1. Transparent Per-Km & Minimum Kilometer Rules',
      body: 'Outstation round trips are billed based on total kilometers covered from garage-to-garage or pickup-to-drop subject to daily minimum running limits: 250 km/day for Sedan (Swift Dzire / Toyota Etios), 300 km/day for SUV / Innova / Innova Crysta, and 350 km/day for 12 & 17/18 Seater Tempo Travellers.'
    },
    {
      title: '2. Tolls, Parking, Hill & State Permit Charges',
      body: 'Per-km and day-rental tariffs cover vehicle hire and fuel. Highway tollgate fees, parking tickets, hill station entry fees (e.g., Kodaikanal, Ooty, Munnar), and inter-state permit taxes (Kerala, Karnataka, Pondicherry, Andhra Pradesh) are borne by the customer at actuals.'
    },
    {
      title: '3. Driver Batta (Allowance)',
      body: 'Daily driver batta applies per calendar day (₹300/day for Sedan, ₹400/day for Ertiga SUV, ₹500/day for Innova / Crysta, ₹600–₹700/day for Tempo Traveller) to cover driver food and accommodation during outstation trips.'
    },
    {
      title: '4. Airport, Local & Cancellation Policy',
      body: 'Madurai Airport (IXM) and Local Sightseeing packages cover fixed hours/kilometers (e.g., 4 Hrs / 20 Km or 8 Hrs / 80 Km); extra hours and kilometers are billed at standard tariff rates. Please inform us at least 6 hours prior to pickup for schedule modifications or cancellations.'
    },
    {
      title: '5. Passenger Safety & Support',
      body: `Smoking, alcohol consumption, and carrying illegal items inside cabs are strictly prohibited. AC may be turned off on steep ghat climbs for engine safety. For 24/7 assistance, contact ${BUSINESS_INFO.phone} or email ${BUSINESS_INFO.email}.`
    }
  ];

  return (
    <div className="bg-ambient-mesh min-h-screen text-slate-800 pb-20">
      <PageBanner
        title="Terms & Conditions"
        subtitle="Clear, transparent cab rental, per-km billing, toll, driver batta, and travel guidelines for Tours and Travels in Madurai."
        badge="Service Guidelines"
        bgImage="/images/hero/thirumalai_nayakkar_mahal.webp"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20" data-no-rv="1">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-4 py-2 rounded-full w-fit">
            <FileCheck2 className="w-4 h-4" />
            <span>Effective 2026 • Transparent Cab Tariff Policy</span>
          </div>

          <div className="space-y-6">
            {clauses.map((c) => (
              <div key={c.title} className="space-y-2 border-b border-slate-100 last:border-b-0 pb-5 last:pb-0">
                <h2 className="text-lg font-black text-slate-900">{c.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed text-justify">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
