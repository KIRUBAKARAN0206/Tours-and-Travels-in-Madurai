import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/constants';

export default function Footer() {

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-sm relative overflow-hidden">
      {/* Top Amber CTA Strip */}
      <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 py-9 px-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Need a 24 Hours Taxi in Madurai Right Now?
            </h3>
            <p className="text-slate-900/85 font-semibold mt-1 text-sm">
              Madurai Airport Taxi, Sedan &amp; Innova Crysta Hire, 12/17 Seater Tempo Traveller &amp;
              Hindi Speaking Drivers.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:+${BUSINESS_INFO.whatsapp}`}
              className="bg-slate-950 text-amber-400 hover:bg-slate-900 font-black px-6 py-3.5 rounded-2xl shadow-lg flex items-center space-x-2 transition-transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <Link
              to="/book"
              className="bg-white text-slate-950 hover:bg-slate-100 font-black px-6 py-3.5 rounded-2xl shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Book Online Now →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Neat Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand + Contact */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="/images/logo/logo_emblem_navbar.webp"
                alt="Tours and Travels in Madurai"
                className="w-12 h-12 rounded-xl bg-white p-1 object-contain shadow"
              />
              <div>
                <h4 className="text-white font-black text-base">Tours &amp; Travels in Madurai</h4>
                <span className="text-xs text-amber-400 font-bold">Travel with Trust since 2015</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs text-justify">
              Best taxi service in Madurai for Madurai cab booking online, Madurai Airport to Hotel
              &amp; Meenakshi Temple taxi, low price Sedan (Dzire &amp; Etios), 7 seater Innova
              Crysta hire, 12 &amp; 17 seater Tempo Traveller on rent, and Hindi speaking drivers.
            </p>
            <div className="space-y-2.5 text-xs pt-1">
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:+${BUSINESS_INFO.whatsapp}`} className="text-slate-200 font-bold hover:text-amber-400">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-slate-300 hover:text-amber-400 break-all">
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-slate-400 leading-relaxed">{BUSINESS_INFO.address}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h5 className="text-amber-400 font-black uppercase tracking-wider text-xs mb-4">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/" className="hover:text-amber-400 transition-colors block">Home</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors block">About Us</Link></li>
              <li><Link to="/routes" className="hover:text-amber-400 transition-colors block">Outstation Routes</Link></li>
              <li><Link to="/vehicles" className="hover:text-amber-400 transition-colors block">Vehicles &amp; Tariff</Link></li>
              <li><Link to="/packages" className="hover:text-amber-400 transition-colors block">Tour Packages</Link></li>
              <li><Link to="/book" className="hover:text-amber-400 transition-colors block">Book a Cab Online</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors block">Contact Desk</Link></li>
            </ul>
          </div>

          {/* Our Cab Services (SEO Keywords) */}
          <div className="lg:col-span-3">
            <h5 className="text-amber-400 font-black uppercase tracking-wider text-xs mb-4">
              Our Cab Services
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/book" className="hover:text-amber-400 transition-colors block">Madurai Taxi Booking &amp; Airport Cab</Link></li>
              <li><Link to="/packages" className="hover:text-amber-400 transition-colors block">Madurai Temple Tour &amp; Hindi Driver</Link></li>
              <li><Link to="/vehicles" className="hover:text-amber-400 transition-colors block">Sedan Taxi (Dzire &amp; Etios 4 Seater)</Link></li>
              <li><Link to="/vehicles" className="hover:text-amber-400 transition-colors block">7 Seater Innova Crysta Hire Madurai</Link></li>
              <li><Link to="/vehicles" className="hover:text-amber-400 transition-colors block">12 &amp; 17 Seater Tempo Traveller Madurai</Link></li>
              <li><Link to="/vehicles" className="hover:text-amber-400 transition-colors block">Tempo Traveller for Marriage &amp; Family</Link></li>
              <li><Link to="/packages" className="hover:text-amber-400 transition-colors block">Tamil Nadu &amp; South India Tour Cabs</Link></li>
            </ul>
          </div>

          {/* Top Outstation Routes + WhatsApp */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-amber-400 font-black uppercase tracking-wider text-xs">
              Top Outstation Routes
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/book?to=Rameswaram" className="hover:text-amber-400 transition-colors block">Madurai to Rameswaram Taxi</Link></li>
              <li><Link to="/book?to=Kanyakumari" className="hover:text-amber-400 transition-colors block">Madurai to Kanyakumari Taxi</Link></li>
              <li><Link to="/book?to=Kodaikanal" className="hover:text-amber-400 transition-colors block">Madurai to Kodaikanal Sedan Taxi</Link></li>
              <li><Link to="/book?to=Chennai" className="hover:text-amber-400 transition-colors block">Madurai to Chennai One Way Taxi</Link></li>
              <li><Link to="/book?to=Trichy" className="hover:text-amber-400 transition-colors block">Madurai to Trichy Airport Taxi</Link></li>
            </ul>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                'Hi Tours and Travels in Madurai, I want to book a cab.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp 24/7 Booking</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal & CodeThrive Infotech Pill */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Tours and Travels in Madurai. All rights reserved.</p>
            <div className="flex items-center gap-2.5">
              <span className="hidden sm:inline text-slate-700">|</span>
              <Link to="/privacy-policy" className="hover:text-amber-400 transition-colors">
                Privacy Policy
              </Link>
              <span className="text-slate-700">|</span>
              <Link to="/terms-and-conditions" className="hover:text-amber-400 transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center">
            <a
              href="https://codethriveinfotech.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-slate-900/95 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-400/50 px-5 py-2 shadow-lg transition-all hover:scale-[1.02]"
            >
              <span className="text-slate-300 text-xs font-medium">Designed &amp; Developed by</span>
              <img
                src="/images/logo/codethrive-logo.webp"
                alt="CodeThrive Infotech"
                className="h-5 w-5 object-contain rounded-sm"
              />
              <span className="font-black text-xs sm:text-sm bg-gradient-to-r from-cyan-400 via-emerald-400 to-lime-400 bg-clip-text text-transparent">
                CodeThrive Infotech
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
