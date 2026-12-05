import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function SplashLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return Math.min(100, prev + 14);
      });
    }, 110);

    const exitTimer = setTimeout(() => {
      setVisible(false);
    }, 1650);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-b from-slate-950 via-[#0a0f1d] to-slate-950 text-white select-none"
          aria-label="Welcome to Tours and Travels in Madurai"
        >
          {/* Background Adiyogi Shiva Atmospheric Backdrop */}
          <motion.div
            initial={{ scale: 1.12, opacity: 0.45 }}
            animate={{ scale: 1.03, opacity: 0.72 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="absolute inset-0 bg-cover bg-center md:bg-[center_30%] filter brightness-105 contrast-110 pointer-events-none"
            style={{ backgroundImage: `url('/assets/unique/adiyogi_shiva_hero.jpg')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-slate-950/45 pointer-events-none" />
          <div className="absolute inset-0 bg-radial from-transparent via-slate-950/20 to-slate-950/60 pointer-events-none" />

          {/* Ambient Radial Golden Glows */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.32, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[480px] h-80 sm:h-[480px] bg-amber-400/20 rounded-full blur-[100px] pointer-events-none"
          />

          {/* Skip Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setVisible(false)}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 text-xs font-bold text-slate-300 hover:text-amber-400 bg-white/10 hover:bg-white/15 px-3.5 py-1.5 rounded-full border border-white/15 transition-colors backdrop-blur-md cursor-pointer z-20"
          >
            Skip ✕
          </motion.button>

          {/* Main Animated Logo */}
          <div className="relative z-10 flex flex-col items-center px-6 max-w-lg w-full text-center">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-6 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-amber-400/25 rounded-full blur-2xl animate-pulse pointer-events-none" />
              <div className="relative z-10">
                <BrandLogo variant="splash" />
              </div>
            </motion.div>

            {/* Brand Tagline & Rating */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2 mt-1"
            >
              <div className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-400 text-xs font-black tracking-wider uppercase backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
                <span>Premium Cab & Outstation Service</span>
              </div>

              <div className="flex items-center justify-center space-x-1 pt-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35 + i * 0.06, type: 'spring', stiffness: 360, damping: 18 }}
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  </motion.div>
                ))}
                <span className="text-xs font-bold text-slate-300 ml-1.5">Trusted by 15,000+ Travelers</span>
              </div>
            </motion.div>

            {/* Sleek Golden Loading Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="w-48 sm:w-64 mt-6"
            >
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden border border-white/10 p-[1px]">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 rounded-full shadow-[0_0_12px_rgba(245,158,11,0.8)]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-400 mt-2 block tracking-widest uppercase">
                Loading Experience...
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

