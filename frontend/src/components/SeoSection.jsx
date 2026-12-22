import React, { useEffect, useState } from 'react';
import { BookOpen, Bus, Car, ChevronLeft, ChevronRight, Languages, MapPin, ShieldCheck } from 'lucide-react';

const GUIDE_ITEMS = [
  {
    icon: MapPin,
    badge: '24 Hours Taxi in Madurai',
    title: 'Airport, Temple & City Cabs',
    theme: 'from-amber-500/15 via-yellow-50/70 to-white border-amber-300',
    iconBg: 'from-amber-500 to-yellow-400 text-slate-950',
    badgeCls: 'bg-amber-100 text-amber-800',
    body: 'Book reliable 24 hours taxi in Madurai for Madurai Airport to Hotel transfers, Madurai Airport to Meenakshi Temple taxi drops, and full-day Madurai temple tour itineraries with transparent cab prices.'
  },
  {
    icon: Languages,
    badge: 'North Indian Tourist Friendly',
    title: 'Hindi Speaking Driver in Madurai',
    theme: 'from-emerald-500/15 via-teal-50/70 to-white border-emerald-300',
    iconBg: 'from-emerald-500 to-teal-400 text-white',
    badgeCls: 'bg-emerald-100 text-emerald-800',
    body: 'Planning a family pilgrimage from North India? Request a polite Hindi speaking driver in Madurai for smooth communication across Meenakshi Temple, Rameswaram, Kanyakumari, and South India tours.'
  },
  {
    icon: Car,
    badge: 'Sedan & Innova Crysta Hire',
    title: 'Dzire, Etios & 7 Seater Innova Crysta',
    theme: 'from-blue-500/15 via-indigo-50/70 to-white border-blue-300',
    iconBg: 'from-blue-600 to-indigo-500 text-white',
    badgeCls: 'bg-blue-100 text-blue-800',
    body: 'Choose a low price 4 seater Sedan taxi (Swift Dzire or Etios) for Madurai to Chennai one way drops and Kodaikanal trips, or book our VIP 7 seater Innova Crysta on rent for Tamil Nadu family tours.'
  },
  {
    icon: Bus,
    badge: 'Group & Marriage Travel',
    title: '12 & 17 Seater Luxury Tempo Traveller',
    theme: 'from-purple-500/15 via-pink-50/70 to-white border-purple-300',
    iconBg: 'from-purple-600 to-pink-500 text-white',
    badgeCls: 'bg-purple-100 text-purple-800',
    body: 'Reserve pushback AC 12 seater and 17 seater luxury Tempo Travellers on rent in Madurai for Madurai to Rameswaram, Kanyakumari family tours, temple circuits, and marriage guest transportation.'
  }
];

const HIGHLIGHT_CARDS = [
  {
    icon: MapPin,
    badge: 'Madurai Outstation Cabs',
    title: 'Rameswaram, Kanyakumari & Kodaikanal',
    theme: 'from-orange-500/15 via-amber-50/70 to-white border-orange-300',
    iconBg: 'from-orange-500 to-amber-400 text-white',
    badgeCls: 'bg-orange-100 text-orange-800',
    body: 'Compare transparent Madurai to Rameswaram cab price, Madurai to Kanyakumari taxi, Madurai to Kodaikanal sedan taxi price, and Madurai to Trichy or Chennai one way cab rates anytime.'
  },
  {
    icon: Languages,
    badge: 'Tailored For Families',
    title: 'Hindi Driver & Tamil Nadu Tour Packages',
    theme: 'from-teal-500/15 via-emerald-50/70 to-white border-teal-300',
    iconBg: 'from-teal-500 to-emerald-400 text-white',
    badgeCls: 'bg-teal-100 text-teal-800',
    body: 'Enjoy stress-free Madurai Rameswaram tour packages and complete South India tour cab booking with verified local and Hindi speaking drivers trusted by families across India.'
  },
  {
    icon: Car,
    badge: 'Economical & VIP Fleet',
    title: 'Low Price Sedan & Innova Airport Taxi',
    theme: 'from-sky-500/15 via-blue-50/70 to-white border-sky-300',
    iconBg: 'from-sky-500 to-blue-600 text-white',
    badgeCls: 'bg-sky-100 text-sky-800',
    body: 'Every Dzire taxi, Etios 4 seater taxi, and 7 seater Innova Crysta Airport taxi in Madurai is sanitized, GPS-tracked, and maintained for smooth ghat and highway rides.'
  },
  {
    icon: Bus,
    badge: 'Spacious Group Coaches',
    title: 'Tempo Traveller Rental for Weddings & Tours',
    theme: 'from-rose-500/15 via-pink-50/70 to-white border-rose-300',
    iconBg: 'from-rose-500 to-pink-500 text-white',
    badgeCls: 'bg-rose-100 text-rose-800',
    body: 'Book 12 seater or 17 seater Tempo Traveller in Madurai with luxury pushback seats, dual AC, and ample luggage carrier for Tamil Nadu family tours and wedding functions.'
  }
];

function ColorfulCard({ item }) {
  const Icon = item.icon;
  return (
    <div
      className={`premium-card bg-gradient-to-br ${item.theme} border-2 rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between`}
    >
      <div className="space-y-3">
        <div className="flex items-center space-x-3.5">
          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.iconBg} flex items-center justify-center shrink-0 shadow-md animate-float`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <span
              className={`inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${item.badgeCls}`}
            >
              {item.badge}
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 mt-1 leading-snug">
              {item.title}
            </h3>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
          {item.body}
        </p>
      </div>
    </div>
  );
}

function MobileSwipeDeck({ items }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="md:hidden">
      <div className="overflow-hidden rounded-3xl">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {items.map((item) => (
            <div key={item.title} className="w-full shrink-0 px-0.5">
              <ColorfulCard item={item} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center space-x-3 mt-4">
        <button
          type="button"
          onClick={() => setIdx((idx - 1 + items.length) % items.length)}
          className="p-1.5 rounded-full bg-slate-100 hover:bg-amber-400 text-slate-700 cursor-pointer"
          aria-label="Previous card"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center space-x-1.5">
          {items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={item.title}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === idx ? 'w-6 bg-amber-500' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setIdx((idx + 1) % items.length)}
          className="p-1.5 rounded-full bg-slate-100 hover:bg-amber-400 text-slate-700 cursor-pointer"
          aria-label="Next card"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function SeoSection() {
  useEffect(() => {
    document.title =
      'Tours and Travels in Madurai | Madurai Taxi Booking, Innova Crysta & Tempo Traveller';
  }, []);

  return (
    <section className="py-16 bg-gradient-to-b from-white via-amber-50/30 to-white border-t border-slate-200" data-no-rv="1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Comprehensive Travel Guide */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 text-xs font-black uppercase tracking-wider mb-3 shadow-sm">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Comprehensive Travel Guide</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              Your Ultimate Guide to Madurai Cab Services &amp; South India Tours
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed text-justify sm:text-center">
              Trusted as the best taxi service in Madurai since 2015, we offer 24 hours Madurai cab
              booking online for airport transfers, temple tours, family vacations, and outstation
              journeys across Tamil Nadu with transparent per-km pricing.
            </p>
          </div>

          {/* Mobile 5s Auto-Swipe Carousel */}
          <MobileSwipeDeck items={GUIDE_ITEMS} />

          {/* Desktop Neat Colorful 2x2 Grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-6">
            {GUIDE_ITEMS.map((item) => (
              <ColorfulCard key={item.title} item={item} />
            ))}
          </div>
        </div>

        {/* Service Highlights */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-black uppercase tracking-wider mb-3 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Service Highlights</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Why Families &amp; Tourists Love Travelling With Us
            </h2>
          </div>

          {/* Mobile 5s Auto-Swipe Carousel */}
          <MobileSwipeDeck items={HIGHLIGHT_CARDS} />

          {/* Desktop Neat Colorful 2x2 Grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-6">
            {HIGHLIGHT_CARDS.map((item) => (
              <ColorfulCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
