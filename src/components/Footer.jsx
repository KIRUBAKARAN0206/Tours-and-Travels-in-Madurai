import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, ArrowUp, ShieldCheck, Clock, Award } from 'lucide-react';
import { PHONE_NUMBER, PHONE_NUMBER_RAW, EMAIL_ADDRESS, ADDRESS } from '../data/taxiData';
import BrandLogo from './BrandLogo';
import { MotionReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-sm relative overflow-hidden">
      
      {/* Top CTA Ribbon - Vibrant Brand Amber Gradient */}
      <MotionReveal direction="up" distance={20} className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 animate-gradient text-slate-950 py-10 px-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Need an Immediate Cab in Madurai or Outstation?
            </h3>
            <p className="text-slate-900 font-semibold text-sm sm:text-base mt-1">
              Guaranteed on-time doorstep pickup at transparent, lowest per-km rates.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center md:justify-end">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={`tel:${PHONE_NUMBER_RAW}`}
              className="btn-shine bg-slate-950 text-amber-400 hover:bg-slate-900 px-6 py-3.5 rounded-xl font-black flex items-center space-x-2 shadow-xl transition-colors"
            >
              <Phone className="w-4 h-4 fill-amber-400" />
              <span>Call: {PHONE_NUMBER}</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={`https://wa.me/${PHONE_NUMBER_RAW}?text=Hi%20Tours%20and%20Travels%20in%20Madurai,%20I%20want%20to%20book%20a%20cab`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3.5 rounded-xl font-black flex items-center space-x-2 shadow-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp Booking</span>
            </motion.a>
          </div>
        </div>
      </MotionReveal>

      {/* Main Footer - 3 Clean Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <StaggerContainer stagger={0.1} className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1: Brand & About (5 cols) */}
          <StaggerItem className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block py-1">
              <BrandLogo variant="footer" />
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Tours and Travels in Madurai is a trusted outstation cab & holiday tour provider offering safe temple pilgrimages, hill station holidays, round trips, and prompt airport transfers across South India.
            </p>

            {/* Quality Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-amber-400 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>24/7 Doorstep Service</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Sanitized AC Cabs</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-yellow-400 text-xs font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>Fixed Transparent Tariff</span>
              </span>
            </div>
          </StaggerItem>

          {/* Col 2: Quick Links (3 cols) */}
          <StaggerItem className="md:col-span-3 space-y-3">
            <h4 className="text-white font-black text-xs tracking-wider uppercase border-b border-slate-800 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/book" className="text-amber-400 font-bold hover:text-white transition-all hover:translate-x-1 flex items-center space-x-1.5">
                  <span className="text-amber-400 font-black">★</span>
                  <span>Book a Cab Online</span>
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-amber-400 transition-all hover:translate-x-1 flex items-center space-x-1.5">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-all hover:translate-x-1 flex items-center space-x-1.5">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link to="/routes" className="hover:text-amber-400 transition-all hover:translate-x-1 flex items-center space-x-1.5">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>Popular Outstation Routes</span>
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="hover:text-amber-400 transition-all hover:translate-x-1 flex items-center space-x-1.5">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>Vehicles & Tariff Chart</span>
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-amber-400 transition-all hover:translate-x-1 flex items-center space-x-1.5">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>Holiday & Temple Packages</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition-all hover:translate-x-1 flex items-center space-x-1.5">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>Contact Desk</span>
                </Link>
              </li>
            </ul>
          </StaggerItem>

          {/* Col 3: Official Head Office & Booking Desk (4 cols) */}
          <StaggerItem className="md:col-span-4 space-y-3">
            <h4 className="text-white font-black text-xs tracking-wider uppercase border-b border-slate-800 pb-2">
              Head Office & Booking Desk
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start space-x-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800/80 hover:border-amber-500/30 transition-colors">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">{ADDRESS}</span>
              </div>

              <div className="flex items-center space-x-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800/80 hover:border-amber-500/30 transition-colors">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span className="text-[11px] text-slate-500 block font-bold uppercase">Direct Hotline (24/7):</span>
                  <a href={`tel:${PHONE_NUMBER_RAW}`} className="text-amber-400 font-black text-sm hover:underline">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800/80 hover:border-amber-500/30 transition-colors">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="truncate">
                  <span className="text-[11px] text-slate-500 block font-bold uppercase">Email Support:</span>
                  <a href={`mailto:${EMAIL_ADDRESS}`} className="text-slate-300 hover:text-amber-400 truncate block">
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </div>
            </div>
          </StaggerItem>

        </StaggerContainer>

        {/* Bottom copyright & scroll-to-top */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-slate-400">
            <p>© {new Date().getFullYear()} Tours and Travels in Madurai. All rights reserved.</p>
            <span>•</span>
            <a 
              href="/sitemap.xml" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-amber-400 transition-colors underline decoration-slate-600"
            >
              XML Sitemap
            </a>
          </div>
          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-slate-400 hover:text-amber-400 transition-colors font-semibold cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
