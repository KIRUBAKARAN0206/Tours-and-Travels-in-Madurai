import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

const PAGE_GUIDES = {
  about: {
    pageTitle: 'About Us | Best Taxi Service in Madurai & Hindi Speaking Drivers',
    kicker: 'Comprehensive Travel Guide',
    heading: 'Why Families & Tourists Choose Our Madurai Cab Service',
    intro:
      'Trusted as the best taxi service in Madurai since 2015, we provide 24 hours cab booking for Madurai Airport pickups, temple tours, and family vacations across Tamil Nadu and South India.',
    blocks: [
      {
        title: 'Hindi Speaking Driver in Madurai',
        theme: 'from-amber-500/15 via-yellow-50/60 to-white border-amber-300',
        text: 'Travelling from North India? We provide polite Hindi speaking drivers in Madurai for smooth communication across Meenakshi Temple, Rameswaram, Kanyakumari, and highway journeys.'
      },
      {
        title: 'Family Cabs & Luxury Group Coaches',
        theme: 'from-emerald-500/15 via-teal-50/60 to-white border-emerald-300',
        text: 'Choose a clean 4 seater Sedan, 7 seater Innova Crysta booking in Madurai, or 12 & 17 seater Tempo Traveller on rent with transparent tariffs and zero hidden charges.'
      }
    ]
  },
  routes: {
    pageTitle: 'Outstation Routes | Madurai to Rameswaram, Kanyakumari, Kodaikanal & Chennai Taxi',
    kicker: 'Outstation Route Guide',
    heading: 'Madurai Outstation Taxi Routes & Transparent Cab Prices',
    intro:
      'Our Madurai cab service operates reliable round-trip and one-way outstation taxis with upfront per-km pricing and zero surge fees.',
    blocks: [
      {
        title: 'Rameswaram, Kanyakumari & Kodaikanal Cabs',
        theme: 'from-amber-500/15 via-yellow-50/60 to-white border-amber-300',
        text: 'Book Madurai to Rameswaram taxi, Madurai to Kanyakumari taxi, and Madurai to Kodaikanal taxi with transparent Sedan, Innova Crysta, and Tempo Traveller cab prices.'
      },
      {
        title: 'Chennai One Way & Trichy Highway Drops',
        theme: 'from-blue-500/15 via-indigo-50/60 to-white border-blue-300',
        text: 'Reserve a comfortable Madurai to Chennai one way Sedan taxi or express Madurai to Trichy taxi with punctual highway chauffeurs and optional Hindi speaking drivers.'
      }
    ]
  },
  vehicles: {
    pageTitle: 'Vehicles & Tariff | Sedan, Innova Crysta & Tempo Traveller in Madurai',
    kicker: 'Fleet & Tariff Guide',
    heading: 'Sedan Taxi, Innova Crysta & Tempo Traveller on Rent in Madurai',
    intro:
      'Select the ideal sanitized AC vehicle for your group size—from low-price 4 seater Sedans to VIP Innova Crysta and luxury group Tempo Travellers.',
    blocks: [
      {
        title: 'Low Price 4 Seater Sedan (Dzire & Etios)',
        theme: 'from-amber-500/15 via-yellow-50/60 to-white border-amber-300',
        text: 'Book Dzire taxi or Etios taxi in Madurai at ₹13/km for Madurai to Chennai drops, Madurai to Kodaikanal sedan trips, and affordable local or airport transfers.'
      },
      {
        title: '7 Seater Innova Crysta Hire Madurai',
        theme: 'from-emerald-500/15 via-teal-50/60 to-white border-emerald-300',
        text: 'Travel in VIP comfort with Innova Crysta booking in Madurai for Airport pickups, Madurai to Rameswaram Innova Crysta trips, and multi-day Tamil Nadu family tours.'
      },
      {
        title: '12 & 17 Seater Luxury Tempo Traveller',
        theme: 'from-purple-500/15 via-pink-50/60 to-white border-purple-300',
        text: 'Hire pushback AC 12 seater or 17 seater Tempo Travellers in Madurai for Rameswaram & Kanyakumari group pilgrimages, Tamil Nadu family tours, and marriage functions.'
      }
    ]
  },
  packages: {
    pageTitle: 'Tour Packages | Madurai Rameswaram & Tamil Nadu Tour Package Taxi',
    kicker: 'Tour Package Guide',
    heading: 'Madurai Temple Tour Taxi & South India Cab Packages',
    intro:
      'Explore Tamil Nadu and Kerala with curated temple circuits and misty hill station itineraries tailored to your family schedule.',
    blocks: [
      {
        title: 'Madurai Temple & Rameswaram Pilgrimage',
        theme: 'from-amber-500/15 via-yellow-50/60 to-white border-amber-300',
        text: 'Cover Meenakshi Amman Temple, Thirumalai Nayakkar Mahal, and a full Madurai Rameswaram tour package with dedicated local or Hindi speaking chauffeurs.'
      },
      {
        title: 'Custom Tamil Nadu & South India Cab Tours',
        theme: 'from-teal-500/15 via-emerald-50/60 to-white border-teal-300',
        text: 'Book Tamil Nadu tour package taxi and South India tour cab booking across Kodaikanal, Kanyakumari, Munnar, Coimbatore Isha Yoga, and Pondicherry by Sedan, Crysta, or Tempo Traveller.'
      }
    ]
  },
  book: {
    pageTitle: 'Book a Cab Online | 24 Hours Madurai Taxi & Airport Pickup',
    kicker: 'Online Cab Booking Guide',
    heading: 'Fast Madurai Cab Booking Online — Airport, City & Outstation',
    intro:
      'Reserve 24 hours taxi in Madurai for Airport to Hotel transfers, Airport to Meenakshi Temple drops, and family outstation trips in under a minute.',
    blocks: [
      {
        title: '24 Hours Airport Pickup & Hindi Driver Request',
        theme: 'from-amber-500/15 via-yellow-50/60 to-white border-amber-300',
        text: 'We track Madurai Airport (IXM) arrivals 24/7 for punctual pickups in Sedan, Innova Crysta, or Tempo Traveller—mention Hindi speaking driver in notes if needed.'
      },
      {
        title: 'Instant Confirmation & Direct WhatsApp Dispatch',
        theme: 'from-emerald-500/15 via-teal-50/60 to-white border-emerald-300',
        text: 'Every online booking generates a unique Booking ID with transparent Madurai tour cab price estimates and forwards directly to our WhatsApp desk.'
      }
    ]
  },
  contact: {
    pageTitle: 'Contact Us | 24 Hours Taxi in Madurai & Tempo Traveller Desk',
    kicker: '24/7 Travel Desk Guide',
    heading: '24 Hours Call & WhatsApp Desk for Madurai Taxi Booking',
    intro:
      'Reach our Avaniapuram, Madurai dispatch team anytime for instant cab quotes, wedding Tempo Traveller bookings, and North Indian family tour planning.',
    blocks: [
      {
        title: 'Weddings, Family Tours & Airport Support',
        theme: 'from-blue-500/15 via-indigo-50/60 to-white border-blue-300',
        text: 'Contact us directly for Tempo Traveller hire for marriage in Madurai, Innova Crysta on rent, or dedicated Hindi speaking driver assistance for Tamil Nadu tours.'
      }
    ]
  }
};

export default function PageSeoGuide({ page }) {
  const guide = PAGE_GUIDES[page];
  const [mIdx, setMIdx] = useState(0);

  useEffect(() => {
    if (guide?.pageTitle) {
      document.title = guide.pageTitle;
    }
    setMIdx(0);
  }, [guide]);

  useEffect(() => {
    if (!guide || guide.blocks.length <= 1) return undefined;
    const t = setInterval(() => {
      setMIdx((prev) => (prev + 1) % guide.blocks.length);
    }, 5000);
    return () => clearInterval(t);
  }, [guide]);

  if (!guide) return null;

  return (
    <section className="py-14 bg-gradient-to-b from-white via-amber-50/25 to-white border-t border-slate-200" data-no-rv="1">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 text-[11px] font-black uppercase tracking-wider shadow-sm">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{guide.kicker}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{guide.heading}</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify sm:text-center">
            {guide.intro}
          </p>
        </div>

        {/* Mobile 5s Auto-Swipe Carousel */}
        <div className="md:hidden">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${mIdx * 100}%)` }}
            >
              {guide.blocks.map((blk) => (
                <div key={blk.title} className="w-full shrink-0 px-0.5">
                  <div className={`bg-gradient-to-br ${blk.theme} border-2 rounded-3xl p-6 shadow-md space-y-2`}>
                    <h3 className="text-base font-black text-slate-900">{blk.title}</h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-justify">{blk.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {guide.blocks.length > 1 && (
            <div className="flex items-center justify-center space-x-3 mt-4">
              <button
                type="button"
                onClick={() => setMIdx((mIdx - 1 + guide.blocks.length) % guide.blocks.length)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-amber-400 text-slate-700 cursor-pointer"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center space-x-1.5">
                {guide.blocks.map((b, i) => (
                  <button
                    key={b.title}
                    type="button"
                    onClick={() => setMIdx(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === mIdx ? 'w-6 bg-amber-500' : 'w-2 bg-slate-300'
                    }`}
                    aria-label={b.title}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setMIdx((mIdx + 1) % guide.blocks.length)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-amber-400 text-slate-700 cursor-pointer"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Desktop Colorful Grid */}
        <div
          className={`hidden md:grid gap-6 ${
            guide.blocks.length === 1
              ? 'md:grid-cols-1 max-w-3xl mx-auto'
              : guide.blocks.length === 3
              ? 'md:grid-cols-3'
              : 'md:grid-cols-2'
          }`}
        >
          {guide.blocks.map((blk) => (
            <div
              key={blk.title}
              className={`premium-card bg-gradient-to-br ${blk.theme} border-2 rounded-3xl p-6 shadow-md space-y-2`}
            >
              <h3 className="text-lg font-black text-slate-900">{blk.title}</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                {blk.text}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-3 pt-1">
          <Link
            to="/book"
            className="hx-shine px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-400 font-black text-xs"
          >
            Book a Cab Now →
          </Link>
          <Link
            to="/vehicles"
            className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs"
          >
            View Fleet &amp; Tariffs
          </Link>
        </div>
      </div>
    </section>
  );
}
