import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { PHONE_NUMBER_RAW } from '../data/taxiData';

export default function FloatingButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-center space-y-2.5 sm:space-y-3 pointer-events-auto"
    >
      {/* WhatsApp Floating Circle Button */}
      <motion.a
        href={`https://wa.me/${PHONE_NUMBER_RAW}?text=Hi%20Tours%20and%20Travels%20in%20Madurai,%20I%20want%20to%20book%20a%20cab`}
        target="_blank"
        rel="noopener noreferrer"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.14, rotate: 6 }}
        whileTap={{ scale: 0.92 }}
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl"
        aria-label="WhatsApp Booking"
        title="Chat on WhatsApp"
      >
        <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border border-white"></span>
        </span>
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-emerald-500" />
      </motion.a>

      {/* Direct Call Floating Circle Button */}
      <motion.a
        href={`tel:${PHONE_NUMBER_RAW}`}
        whileHover={{ scale: 1.14, rotate: -6 }}
        whileTap={{ scale: 0.92 }}
        className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-xl animate-pulse-glow"
        aria-label="Call Now"
        title="Call Tours and Travels in Madurai"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 fill-slate-950 text-slate-950" />
      </motion.a>
    </motion.div>
  );
}
