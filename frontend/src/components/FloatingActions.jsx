import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/constants';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col space-y-3">
      <a
        href={`tel:${BUSINESS_INFO.whatsapp}`}
        title="Call 24/7 Booking Desk"
        className="w-13 h-13 rounded-full bg-slate-900 hover:bg-slate-800 text-amber-400 shadow-xl border-2 border-amber-400/60 flex items-center justify-center transition-transform hover:scale-110"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
          'Hi Tours and Travels in Madurai, I want to enquire about cab booking.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl flex items-center justify-center transition-transform hover:scale-110"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
