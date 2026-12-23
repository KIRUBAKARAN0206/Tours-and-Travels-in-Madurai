import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Car, CheckCircle2, Clock, MapPin, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageSeoGuide from '../components/PageSeoGuide';
import { BUSINESS_INFO } from '../data/constants';
import { t } from '../data/translations';

export default function AboutPage({ lang }) {
  const tr = t(lang).pages;

  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Hindi Speaking Driver in Madurai & Local Experts',
      badge: 'North Indian Tourist Friendly',
      theme: 'from-amber-500/15 via-yellow-50/70 to-white border-amber-300',
      iconBg: 'from-amber-500 to-yellow-400 text-slate-950',
      badgeCls: 'bg-amber-100 text-amber-800',
      desc: 'Book a Madurai taxi for North Indian tourists with polite Hindi speaking drivers in Madurai who know Meenakshi Temple darshan timings, Rameswaram routes, and highway stops.'
    },
    {
      icon: Award,
      title: 'Transparent Madurai Tour Cab Price',
      badge: 'Best Taxi Service in Madurai',
      theme: 'from-emerald-500/15 via-teal-50/70 to-white border-emerald-300',
      iconBg: 'from-emerald-500 to-teal-400 text-white',
      badgeCls: 'bg-emerald-100 text-emerald-800',
      desc: 'Zero hidden surcharges on Madurai to Rameswaram cab price, Madurai to Kodaikanal sedan taxi price, and Madurai to Kanyakumari Tempo Traveller price quotes.'
    },
    {
      icon: Car,
      title: 'Sedan, Innova Crysta & Tempo Traveller Fleet',
      badge: 'Dzire • Etios • Crysta • 12/17 Seater',
      theme: 'from-blue-500/15 via-indigo-50/70 to-white border-blue-300',
      iconBg: 'from-blue-600 to-indigo-500 text-white',
      badgeCls: 'bg-blue-100 text-blue-800',
      desc: 'From low price 4 seater Sedan taxis (Dzire & Etios) and 7 seater Innova Crysta on rent in Madurai to 12 seater & 17 seater luxury Tempo Travellers for marriage and family tours.'
    },
    {
      icon: Clock,
      title: '24 Hours Taxi in Madurai & Airport Pickup',
      badge: '100% Punctual',
      theme: 'from-purple-500/15 via-pink-50/70 to-white border-purple-300',
      iconBg: 'from-purple-600 to-pink-500 text-white',
      badgeCls: 'bg-purple-100 text-purple-800',
      desc: 'Fast Madurai Airport to Hotel taxi and Madurai Airport to Meenakshi Temple taxi transfers, plus punctual 24/7 pickups across Madurai Junction and city hotels.'
    }
  ];

  return (
    <div className="bg-ambient-mesh min-h-screen text-slate-900 relative overflow-hidden">
      <PageBanner
        title={tr.aboutTitle}
        subtitle="Dedicated to safe, transparent, and memorable travel experiences across Madurai, Tamil Nadu & South India since 2015."
        badge="Trusted Travel Partner"
        bgImage="/images/hero/thirumalai_nayakkar_mahal.webp"
      />

      {/* Ambient decorative blurs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14 relative z-10">
        {/* Vibrant Heritage & Story Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-2xl border border-amber-400/30">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative p-3 rounded-3xl bg-gradient-to-tr from-amber-400/20 via-amber-500/10 to-transparent border border-amber-400/40 shadow-xl">
              <img
                src="/images/logo/logo_full.webp"
                alt="Tours and Travels in Madurai Logo"
                className="w-full max-w-xs mx-auto rounded-2xl animate-float"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Best Taxi Service in Madurai Since 2015</span>
            </span>

            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              Trusted Madurai Cab Service, Hindi Drivers &amp; Outstation Fleet
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
              Headquartered at Avaniapuram, Madurai, we provide <strong className="text-amber-300">24 hours taxi in Madurai</strong>{' '}
              for <strong className="text-amber-300">Madurai Airport taxi</strong> pickups,{' '}
              <strong className="text-amber-300">Madurai temple tour taxi</strong> sightseeing,{' '}
              <strong className="text-amber-300">taxi booking in Madurai for family</strong> vacations,
              and <strong className="text-amber-300">Madurai taxi for North Indian tourists</strong> with
              fluent <strong className="text-amber-300">Hindi speaking drivers in Madurai</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200">
              {[
                'Sanitized AC Sedan, Innova Crysta & Tempo',
                'Hindi, Tamil & English Speaking Drivers',
                'Zero Surge & Clear Per-Km Billing',
                '24/7 Airport & Railway Junction Pickup'
              ].map((pt) => (
                <div key={pt} className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-2 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-semibold">{pt}</span>
                </div>
              ))}
            </div>

            <div className="flex items-start space-x-2.5 text-xs text-amber-100 bg-amber-400/10 border border-amber-400/30 p-4 rounded-2xl">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-amber-300">Head Office:</strong> {BUSINESS_INFO.address}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/book"
                className="hx-shine px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-sm shadow-lg"
              >
                Book Your Ride Today →
              </Link>
              <a
                href={`tel:+${BUSINESS_INFO.whatsapp}`}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm flex items-center space-x-2"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Colorful Animated Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className={`premium-card bg-gradient-to-br ${p.theme} rounded-3xl p-7 border-2 shadow-md flex space-x-4`}
              >
                <div
                  className={`w-13 h-13 rounded-2xl bg-gradient-to-tr ${p.iconBg} flex items-center justify-center shrink-0 shadow-md animate-float`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <span className={`inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${p.badgeCls}`}>
                    {p.badge}
                  </span>
                  <h3 className="text-lg font-black text-slate-900">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <PageSeoGuide page="about" />
    </div>
  );
}
