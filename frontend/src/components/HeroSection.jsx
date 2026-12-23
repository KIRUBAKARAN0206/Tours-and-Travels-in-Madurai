import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  User
} from 'lucide-react';
import CountUp from './CountUp';
import CityAutocomplete from './CityAutocomplete';
import { BUSINESS_INFO, HERO_SLIDES } from '../data/constants';
import { t } from '../data/translations';
import { api } from '../services/api';

export default function HeroSection({ lang, vehicles = [] }) {
  const tr = t(lang).hero;
  const [slideIdx, setSlideIdx] = useState(0);
  const [ready, setReady] = useState(false);
  const [tripType, setTripType] = useState('outstation_round');
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [vehicleId, setVehicleId] = useState('dzire');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    let timer;
    let observer;
    const activate = () => {
      timer = setTimeout(() => {
        setSlideIdx(0);
        setReady(true);
      }, 1800);
    };

    if (document.body.classList.contains('go')) {
      activate();
    } else {
      observer = new MutationObserver(() => {
        if (document.body.classList.contains('go')) {
          observer.disconnect();
          activate();
        }
      });
      observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    const timer = setTimeout(() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length), 6500);
    return () => clearTimeout(timer);
  }, [ready, slideIdx]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleQuickBook = async (e) => {
    e.preventDefault();
    setError('');
    if (!pickup.trim()) {
      setError('Please enter Pickup City.');
      return;
    }
    if (tripType !== 'local' && !drop.trim()) {
      setError('Please enter Drop City.');
      return;
    }
    if (!date) {
      setError('Please select Pickup Date.');
      return;
    }
    if (!time) {
      setError('Please select Pickup Time.');
      return;
    }
    if (!vehicleId) {
      setError('Please choose a Vehicle.');
      return;
    }
    if (!name.trim()) {
      setError('Please enter Your Name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit Mobile Number.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.createBooking({
        tripType,
        pickupLocation: pickup.trim(),
        dropDestination: tripType === 'local' ? 'Madurai Sightseeing' : drop.trim(),
        pickupDate: date,
        pickupTime: time,
        vehicleId,
        passengerName: name,
        phone
      });
      setConfirmed(res);
      if (res.whatsappUrl) {
        window.open(res.whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      setError(err.message || 'Unable to create booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center py-12 lg:py-20 overflow-hidden">
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.place}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <picture className="w-full h-full block">
            {s.wideImage && <source media="(min-width: 768px)" srcSet={s.wideImage} />}
            <img
              src={s.image}
              style={{ objectPosition: s.pos || 'center' }}
              alt={s.title}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding={idx === 0 ? 'sync' : 'async'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              className={`w-full h-full object-cover object-center ${
                idx === slideIdx ? ['hx-kb', 'hx-kb2', 'hx-kb3'][idx % 3] : ''
              }`}
            />
          </picture>
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/35 via-slate-950/10 to-slate-950/25 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-black/5 pointer-events-none" />

      <button
        type="button"
        onClick={prevSlide}
        className="hidden md:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/85 hover:bg-amber-400 text-slate-900 shadow-xl items-center justify-center transition-all hover:scale-110 active:scale-95 backdrop-blur-sm cursor-pointer"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        className="hidden md:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/85 hover:bg-amber-400 text-slate-900 shadow-xl items-center justify-center transition-all hover:scale-110 active:scale-95 backdrop-blur-sm cursor-pointer"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div key={'pl' + slideIdx} className="hx-place" aria-hidden="true">
        <span className="hx-pin">
          <MapPin className="w-4 h-4" />
        </span>
        <span>
          <b>{currentSlide.place}</b>
          <small>{currentSlide.sub}</small>
        </span>
      </div>

      <div key={'wp' + slideIdx} className="hx-wipe" aria-hidden="true" />

      <div className="hx-fx" aria-hidden="true">
        {[0, 1, 2].map((b) => (
          <b key={'b' + b} style={{ '--x': 18 + b * 30 + '%', '--dl': -b * 2 + 's' }} />
        ))}
        {Array.from({ length: 16 }).map((_, idx) => (
          <i
            key={idx}
            style={{
              '--x': ((idx * 37 + 8) % 100) + '%',
              '--s': 4 + ((idx * 7) % 9) + 'px',
              '--d': 9 + ((idx * 3) % 9) + 's',
              '--dl': -idx * 1.4 + 's'
            }}
          />
        ))}
      </div>

      <div className="hx-road" aria-hidden="true">
        <img className="hx-car hdr-car" src="/images/cars/dzire.webp" alt="" />
      </div>

      <div className="hx-prog" aria-hidden="true">
        {ready && <i key={slideIdx} />}
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.place}
            type="button"
            onClick={() => setSlideIdx(idx)}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              idx === slideIdx ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/60 hover:bg-white'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="hx-card bg-slate-950/50 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl space-y-5">
              <div
                key={'t' + slideIdx}
                className="hx-in-1 inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 text-xs sm:text-sm font-black tracking-wide shadow-md"
              >
                <Sparkles className="w-4 h-4 fill-slate-950 hx-spin" />
                <span>{currentSlide.tag}</span>
              </div>

              <h1
                key={'h' + slideIdx}
                className="hx-in-2 text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.2] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
              >
                {tr.headingPrefix} <br />
                <span className="text-amber-400 hx-shimmer">
                  {lang === 'ta'
                    ? 'டூர்ஸ் அண்ட் டிராவல்ஸ் இன் மதுரை'
                    : lang === 'hi'
                    ? 'टूर्स एंड ट्रैवल्स इन मदुरै'
                    : currentSlide.title}
                </span>
              </h1>

              <p
                key={'p' + slideIdx}
                className="hx-in-3 text-sm sm:text-base text-slate-100 font-medium leading-relaxed drop-shadow-[0_1px_5px_rgba(0,0,0,0.9)]"
              >
                {lang === 'ta'
                  ? 'மதுரை, ராமேஸ்வரம், கொடைக்கானல், கன்னியாகுமரி அவுட்ஸ்டேஷன் பயணங்களுக்கு தூய்மையான கார்கள், நம்பகமான கட்டணம்.'
                  : lang === 'hi'
                  ? 'मदुरै, रामेश्वरम, कोडइकनाल और कन्याकुमारी की सुरक्षित यात्रा के लिए स्वच्छ एसी कैब और पारदर्शी किराया।'
                  : `${currentSlide.desc} Book 24 hours taxi in Madurai for Madurai Airport taxi pickups, Madurai temple tour taxi, low price Sedan, 7 seater Innova Crysta & Tempo Traveller with Hindi speaking drivers.`}
              </p>

              <div className="hx-in-4 grid grid-cols-3 gap-2.5 pt-2 text-center">
                <div className="bg-white/15 backdrop-blur-md border border-white/20 p-3 rounded-2xl">
                  <span className="block text-xl sm:text-2xl font-black text-amber-400">
                    <CountUp to={15000} comma suffix="+" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold text-slate-200">
                    Trips Completed
                  </span>
                </div>
                <div className="bg-white/15 backdrop-blur-md border border-white/20 p-3 rounded-2xl">
                  <span className="block text-xl sm:text-2xl font-black text-amber-400">
                    <CountUp to={4.9} dec={1} suffix=" ★" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold text-slate-200">
                    Customer Rating
                  </span>
                </div>
                <div className="bg-white/15 backdrop-blur-md border border-white/20 p-3 rounded-2xl">
                  <span className="block text-xl sm:text-2xl font-black text-amber-400">
                    <CountUp to={100} suffix="%" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold text-slate-200">
                    Punctual Pickup
                  </span>
                </div>
              </div>

              <div className="hx-in-5 flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
                <a
                  href={`tel:${BUSINESS_INFO.whatsapp}`}
                  className="hx-shine flex items-center space-x-2 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black px-6 py-3.5 rounded-xl shadow-lg active:scale-95 transition-all text-sm sm:text-base"
                >
                  <Phone className="w-4 h-4 fill-slate-950" />
                  <span>
                    {tr.callNow} {BUSINESS_INFO.phone}
                  </span>
                </a>
                <Link
                  to="/packages"
                  className="flex items-center space-x-2 bg-white/95 hover:bg-white text-slate-950 font-black px-6 py-3.5 rounded-xl border border-white shadow-lg active:scale-95 transition-all text-sm sm:text-base"
                >
                  <span>{tr.viewPackages}</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="hx-in-r hx-ring bg-white/95 backdrop-blur-xl border border-white rounded-3xl p-6 sm:p-7 shadow-2xl text-slate-900">
              <div className="pb-3.5 border-b border-slate-200">
                <h2 className="text-xl font-black text-slate-900 flex items-center space-x-2">
                  <Car className="w-5 h-5 text-amber-500" />
                  <span>{tr.instantBooking}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === 'en'
                    ? 'Madurai Cab Booking Online • 24 Hours Taxi Service'
                    : tr.instantSub}
                </p>
              </div>

              {confirmed ? (
                <div className="pt-5 space-y-4 text-slate-900">
                  <div className="flex items-center space-x-3 text-emerald-700 bg-emerald-50 border border-emerald-200 p-4 rounded-2xl">
                    <CheckCircle2 className="w-7 h-7 shrink-0" />
                    <div>
                      <div className="text-xs font-bold uppercase">
                        Saved &amp; Sent to WhatsApp ({BUSINESS_INFO.phone})
                      </div>
                      <div className="text-lg font-black">ID: #{confirmed.booking.booking_code}</div>
                    </div>
                  </div>
                  <div className="text-xs space-y-1.5 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <p>
                      <strong>Route:</strong> {confirmed.booking.pickup_location} →{' '}
                      {confirmed.booking.drop_destination}
                    </p>
                    <p>
                      <strong>Schedule:</strong> {confirmed.booking.pickup_date} at{' '}
                      {confirmed.booking.pickup_time}
                    </p>
                    <p>
                      <strong>Vehicle:</strong> {confirmed.booking.vehicle_name}
                    </p>
                    <p>
                      <strong>Est. Fare:</strong> ₹
                      {Number(confirmed.booking.estimated_fare).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <a
                      href={confirmed.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center space-x-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open WhatsApp ({BUSINESS_INFO.phone})</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmed(null)}
                      className="text-xs text-slate-500 hover:text-slate-800 font-semibold pt-1 cursor-pointer"
                    >
                      Book Another Ride
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl my-4 text-xs font-bold">
                    {[
                      { id: 'outstation_round', label: tr.outstation },
                      { id: 'local', label: tr.local },
                      { id: 'airport', label: tr.airport }
                    ].map((tabItem) => (
                      <button
                        key={tabItem.id}
                        type="button"
                        onClick={() => setTripType(tabItem.id)}
                        className={`py-2 px-1 rounded-lg transition-all text-center cursor-pointer ${
                          tripType === tabItem.id
                            ? 'bg-amber-400 text-slate-950 font-black shadow'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {tabItem.label}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleQuickBook} className="hx-form space-y-3">
                    {error && (
                      <div className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 p-2 rounded-xl">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          {tr.pickupCity} <span className="text-red-500">*</span>
                        </label>
                        <CityAutocomplete
                          required
                          value={pickup}
                          onChange={setPickup}
                          placeholder="e.g. Madurai"
                          className="py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-900 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          {tripType === 'local' ? 'Package' : tr.dropCity}{' '}
                          {tripType !== 'local' && <span className="text-red-500">*</span>}
                        </label>
                        {tripType === 'local' ? (
                          <input
                            type="text"
                            readOnly
                            value="Madurai Sightseeing"
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-xs font-bold text-slate-600"
                          />
                        ) : (
                          <CityAutocomplete
                            required
                            value={drop}
                            onChange={setDrop}
                            excludeCity={pickup}
                            placeholder="e.g. Rameswaram"
                            className="py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-900 focus:outline-none focus:border-amber-500"
                          />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1 flex items-center space-x-1">
                          <Calendar className="w-3 h-3 text-amber-500" />
                          <span>{tr.date} <span className="text-red-500">*</span></span>
                        </label>
                        <input
                          type={date ? 'date' : 'text'}
                          required
                          placeholder="DD/MM/YYYY"
                          value={date}
                          onFocus={(e) => {
                            e.target.type = 'date';
                            e.target.showPicker?.();
                          }}
                          onBlur={(e) => {
                            if (!e.target.value) e.target.type = 'text';
                          }}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1 flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-amber-500" />
                          <span>{tr.time} <span className="text-red-500">*</span></span>
                        </label>
                        <input
                          type={time ? 'time' : 'text'}
                          required
                          placeholder="HH:MM AM/PM"
                          value={time}
                          onFocus={(e) => {
                            e.target.type = 'time';
                            e.target.showPicker?.();
                          }}
                          onBlur={(e) => {
                            if (!e.target.value) e.target.type = 'text';
                          }}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        {tr.vehicleChoice} <span className="text-red-500">*</span>
                      </label>
                      <select
                        required
                        value={vehicleId}
                        onChange={(e) => setVehicleId(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
                      >
                        {(vehicles.length
                          ? vehicles
                          : [{ id: 'dzire', name: 'Swift Dzire AC', price: '₹13/km' }]
                        ).map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name} ({v.price})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          placeholder="Your Name *"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                        />
                      </div>
                      <div className="relative">
                        <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                        <input
                          type="tel"
                          required
                          minLength={10}
                          placeholder="Mobile No. *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="hx-shine w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-sm shadow-lg transition-all cursor-pointer disabled:opacity-60"
                    >
                      {submitting ? 'Confirming...' : tr.confirmBtn}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
