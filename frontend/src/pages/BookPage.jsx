import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, IndianRupee, MessageCircle, ShieldCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import CityAutocomplete from '../components/CityAutocomplete';
import PageSeoGuide from '../components/PageSeoGuide';
import { BUSINESS_INFO, TRIP_TYPES } from '../data/constants';
import { api } from '../services/api';

export default function BookPage({ catalog }) {
  const { vehicles = [] } = catalog;
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    tripType: searchParams.get('tripType') || 'outstation_round',
    pickupLocation: searchParams.get('from') || '',
    dropDestination: searchParams.get('to') || '',
    doorstepAddress: '',
    pickupDate: '',
    returnDate: '',
    pickupTime: '',
    vehicleId: searchParams.get('vehicleId') || 'dzire',
    passengers: 2,
    passengerName: '',
    phone: '',
    email: '',
    days: Number(searchParams.get('days')) || 1,
    notes: searchParams.get('package') ? `Interested in Package: ${searchParams.get('package')}` : ''
  });

  const [estimate, setEstimate] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    api
      .estimateFare({
        tripType: form.tripType,
        vehicleId: form.vehicleId,
        fromCity: form.pickupLocation || 'Madurai',
        toCity: form.dropDestination || 'Rameswaram',
        days: form.days
      })
      .then(setEstimate)
      .catch(() => {});
  }, [form.tripType, form.vehicleId, form.pickupLocation, form.dropDestination, form.days]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.pickupLocation.trim()) {
      setError('Please enter Pickup City.');
      return;
    }
    if (form.tripType !== 'local' && !form.dropDestination.trim()) {
      setError('Please enter Drop Destination.');
      return;
    }
    if (!form.doorstepAddress.trim()) {
      setError('Please enter Doorstep Pickup Address.');
      return;
    }
    if (!form.pickupDate) {
      setError('Please select Pickup Date.');
      return;
    }
    if (form.tripType === 'outstation_round' && !form.returnDate) {
      setError('Please select Return Date.');
      return;
    }
    if (!form.pickupTime) {
      setError('Please select Pickup Time.');
      return;
    }
    if (!form.passengerName.trim()) {
      setError('Please enter Lead Passenger Name.');
      return;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit Mobile / WhatsApp Number.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.createBooking(form);
      setResult(res);
      if (res.whatsappUrl) {
        window.open(res.whatsappUrl, '_blank', 'noopener,noreferrer');
      }
      window.scrollTo({ top: 150, behavior: 'smooth' });
    } catch (err) {
      setError(err.message || 'Failed to save booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-slate-100 via-slate-50 to-white min-h-screen text-slate-900 pb-20">
      <PageBanner
        title="Madurai Cab Booking Online"
        subtitle="Book 24 hours taxi in Madurai for Madurai Airport to Hotel taxi, Meenakshi Temple tour taxi, Sedan (Dzire/Etios), 7 seater Innova Crysta & 12/17 seater Tempo Traveller."
        badge="Instant Booking ID & WhatsApp Confirmation"
        bgImage="/images/hero/meenakshi_gopuram_sunset.webp"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20" data-no-rv="1">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 w-full" />

          {result ? (
            <div className="p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  Booking Saved &amp; Forwarded to WhatsApp ({BUSINESS_INFO.phone})
                </span>
                <h2 className="text-3xl font-black text-slate-900 mt-3">
                  Booking ID: #{result.booking.booking_code}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Your booking details have been opened on WhatsApp ({BUSINESS_INFO.phone}). Click
                  below if you need to re-send.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 text-left border border-slate-200 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Passenger:</span>
                  <strong>
                    {result.booking.passenger_name} ({result.booking.phone})
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Route:</span>
                  <strong>
                    {result.booking.pickup_location} → {result.booking.drop_destination}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Pickup:</span>
                  <strong>
                    {result.booking.pickup_date} at {result.booking.pickup_time}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Vehicle:</span>
                  <strong>{result.booking.vehicle_name}</strong>
                </div>
                <div className="flex justify-between text-base pt-2 border-t border-slate-200">
                  <span>Estimated Total Fare:</span>
                  <strong className="text-amber-600">
                    ₹{Number(result.booking.estimated_fare).toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Booking on WhatsApp ({BUSINESS_INFO.phone})</span>
                </a>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="px-6 py-3.5 rounded-xl bg-slate-950 text-amber-400 font-black text-sm cursor-pointer"
                >
                  Book Another Ride
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-black text-slate-900">
                    Taxi Booking in Madurai for Family, Airport &amp; Outstation Trips
                  </h2>
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Trip Type</label>
                    <select
                      value={form.tripType}
                      onChange={(e) => setForm({ ...form, tripType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 font-bold text-sm"
                    >
                      {TRIP_TYPES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Pickup City *</label>
                    <CityAutocomplete
                      required
                      value={form.pickupLocation}
                      onChange={(val) => setForm({ ...form, pickupLocation: val })}
                      placeholder="Type pickup city (e.g. Madurai)"
                      className="py-3 rounded-xl border border-slate-300 bg-slate-50 font-bold text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
                      Drop Destination *
                    </label>
                    {form.tripType === 'local' ? (
                      <input
                        type="text"
                        readOnly
                        value="Local Madurai Sightseeing (8 Hr / 80 Km)"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-100 font-bold text-sm text-slate-600"
                      />
                    ) : (
                      <CityAutocomplete
                        required
                        value={form.dropDestination}
                        onChange={(val) => setForm({ ...form, dropDestination: val })}
                        excludeCity={form.pickupLocation}
                        placeholder="Type drop city (e.g. Rameswaram)"
                        className="py-3 rounded-xl border border-slate-300 bg-slate-50 font-bold text-sm focus:outline-none focus:border-amber-500"
                      />
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
                      Doorstep Pickup Address / Airport / Railway Junction *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Madurai Airport Arrival Gate or Hotel Name, Anna Nagar"
                      value={form.doorstepAddress}
                      onChange={(e) => setForm({ ...form, doorstepAddress: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Pickup Date *</label>
                    <input
                      type={form.pickupDate ? 'date' : 'text'}
                      required
                      placeholder="DD/MM/YYYY"
                      value={form.pickupDate}
                      onFocus={(e) => {
                        e.target.type = 'date';
                        e.target.showPicker?.();
                      }}
                      onBlur={(e) => {
                        if (!e.target.value) e.target.type = 'text';
                      }}
                      onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold placeholder:text-slate-400"
                    />
                  </div>

                  {form.tripType === 'outstation_round' ? (
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Return Date *</label>
                      <input
                        type={form.returnDate ? 'date' : 'text'}
                        required
                        placeholder="DD/MM/YYYY"
                        value={form.returnDate}
                        onFocus={(e) => {
                          e.target.type = 'date';
                          e.target.showPicker?.();
                        }}
                        onBlur={(e) => {
                          if (!e.target.value) e.target.type = 'text';
                        }}
                        onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold placeholder:text-slate-400"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Trip Days</label>
                      <input
                        type="number"
                        min="1"
                        max="30"
                        value={form.days}
                        onChange={(e) =>
                          setForm({ ...form, days: Math.max(1, Number(e.target.value) || 1) })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Pickup Time *</label>
                    <input
                      type={form.pickupTime ? 'time' : 'text'}
                      required
                      placeholder="HH:MM AM/PM"
                      value={form.pickupTime}
                      onFocus={(e) => {
                        e.target.type = 'time';
                        e.target.showPicker?.();
                      }}
                      onBlur={(e) => {
                        if (!e.target.value) e.target.type = 'text';
                      }}
                      onChange={(e) => setForm({ ...form, pickupTime: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Select Vehicle</label>
                    <select
                      value={form.vehicleId}
                      onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 font-bold text-sm"
                    >
                      {vehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name} ({v.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
                      Lead Passenger Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={form.passengerName}
                      onChange={(e) => setForm({ ...form, passengerName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Passengers</label>
                    <input
                      type="number"
                      min="1"
                      max="18"
                      value={form.passengers}
                      onChange={(e) => setForm({ ...form, passengers: Number(e.target.value) || 1 })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Special Trip Notes</label>
                    <textarea
                      rows="2"
                      placeholder="Luggage details, senior citizen seating, temple darshan stops..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="bg-slate-950 text-white rounded-3xl p-6 space-y-4 sticky top-24">
                  <div className="text-xs font-black uppercase tracking-wider text-amber-400">
                    Booking Fare Summary
                  </div>
                  {estimate ? (
                    <>
                      <div className="flex items-baseline justify-between border-b border-slate-800 pb-3">
                        <span className="text-xs text-slate-400">Estimated Total</span>
                        <span className="text-3xl font-black text-amber-400 flex items-center">
                          <IndianRupee className="w-6 h-6" />
                          {Number(estimate.estimatedTotal || 0).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="space-y-2 text-xs text-slate-300">
                        <div className="flex justify-between">
                          <span>Cab:</span>
                          <strong>{estimate.vehicle?.name}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Billable Km:</span>
                          <strong>{estimate.billableKm} km</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Driver Batta:</span>
                          <strong>₹{estimate.driverBatta}</strong>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400 bg-slate-900 p-3 rounded-xl border border-slate-800">
                        {estimate.breakdown}. {estimate.extraNotes}
                      </p>
                    </>
                  ) : (
                    <p className="text-xs text-slate-400">Calculating trip summary...</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="hx-shine w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-sm shadow-lg cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? 'Saving Booking...' : 'Confirm & Generate Booking ID →'}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="mt-16">
        <PageSeoGuide page="book" />
      </div>
    </div>
  );
}
