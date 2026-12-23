import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageSeoGuide from '../components/PageSeoGuide';
import { BUSINESS_INFO } from '../data/constants';
import { t } from '../data/translations';
import { api } from '../services/api';

export default function ContactPage({ lang }) {
  const tr = t(lang).pages;
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    travelDetails: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await api.createEnquiry(form);
      setSaved(res);
      if (res.whatsappUrl) {
        window.open(res.whatsappUrl, '_blank', 'noopener,noreferrer');
      }
      setForm({ name: '', phone: '', email: '', travelDetails: '', message: '' });
    } catch (err) {
      setError(err.message || 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-ambient-mesh min-h-screen text-slate-800 relative overflow-hidden">
      <PageBanner
        title={tr.contactTitle}
        subtitle={tr.contactSub}
        badge="24/7 Support"
        bgImage="/images/destinations/rameswaram.webp"
      />

      {/* Decorative background orbs */}
      <div className="absolute top-72 left-0 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 right-0 w-80 h-80 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10" data-no-rv="1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Colorful Interactive Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href={`tel:+${BUSINESS_INFO.whatsapp}`}
              className="premium-card flex items-start space-x-4 bg-gradient-to-br from-amber-500/15 via-yellow-50/80 to-white border-2 border-amber-300 hover:border-amber-500 p-6 rounded-3xl shadow-md transition-all"
            >
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center shrink-0 text-slate-950 shadow-md animate-float">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] text-amber-800 uppercase tracking-wider font-black block">
                  24/7 Phone Booking
                </span>
                <span className="text-2xl font-black text-slate-900 block">{BUSINESS_INFO.phone}</span>
                <span className="text-xs text-slate-600 font-medium">Instant cab confirmation &amp; airport dispatch</span>
              </div>
            </a>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                'Hi Tours and Travels in Madurai, I need cab quotation details.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-card flex items-start space-x-4 bg-gradient-to-br from-emerald-500/15 via-teal-50/80 to-white border-2 border-emerald-300 hover:border-emerald-500 p-6 rounded-3xl shadow-md transition-all"
            >
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shrink-0 text-white shadow-md animate-float">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] text-emerald-800 uppercase tracking-wider font-black block">
                  WhatsApp Instant Quote
                </span>
                <span className="text-lg font-black text-slate-900 block">Chat with Madurai Desk</span>
                <span className="text-xs text-slate-600 font-medium">Share route &amp; get instant cab fare</span>
              </div>
            </a>

            <div className="premium-card bg-gradient-to-br from-blue-500/10 via-indigo-50/60 to-white border-2 border-blue-200 p-6 rounded-3xl shadow-md space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-black uppercase text-blue-800">Email Support</div>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="text-sm font-black text-slate-900 break-all hover:text-amber-600">
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3 pt-2 border-t border-blue-100">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-black uppercase text-purple-800">Madurai Office</div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 bg-white/80 px-3.5 py-2.5 rounded-xl border border-blue-100">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Open 24 Hours · 365 Days (Airport &amp; Outstation)</span>
              </div>
            </div>
          </div>

          {/* Elevated Stylish Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-amber-200/80 shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white px-7 py-6 border-b border-slate-800">
              <div className="inline-flex items-center space-x-1.5 text-[11px] font-black uppercase tracking-wider text-amber-400 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Direct WhatsApp &amp; Desk Callback</span>
              </div>
              <h2 className="text-2xl font-black">
                24 Hours Madurai Taxi Booking &amp; Custom Tour Enquiry
              </h2>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Contact our Madurai cab service desk for Madurai Airport taxi pickups, Hindi speaking
                driver requests for North Indian tourists, Innova Crysta hire, or 12/17 seater Tempo
                Traveller hire for marriage and Tamil Nadu family tours.
              </p>
            </div>

            <div className="p-7 sm:p-8">
              {saved ? (
                <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-6 text-center space-y-4">
                  <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
                  <h3 className="text-xl font-black text-slate-900">Enquiry Received!</h3>
                  <p className="text-xs text-slate-600">
                    Our Madurai travel desk has received your request (#{saved.enquiry.id}) and opened WhatsApp ({BUSINESS_INFO.phone}).
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={saved.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center space-x-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open WhatsApp ({BUSINESS_INFO.phone})</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSaved(null)}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp Number"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="Email Address (Optional)"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Travel Route / Dates</label>
                      <input
                        type="text"
                        placeholder="e.g. 3-Day Rameswaram & Kodaikanal"
                        value={form.travelDetails}
                        onChange={(e) => setForm({ ...form, travelDetails: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Trip Requirements</label>
                    <textarea
                      rows="4"
                      placeholder="Tell us number of passengers, Sedan / Innova Crysta / Tempo Traveller preference, or Hindi driver request..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="hx-shine w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-sm flex items-center justify-center space-x-2 shadow-lg cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting...' : 'Submit & Send via WhatsApp →'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <PageSeoGuide page="contact" />
    </div>
  );
}
