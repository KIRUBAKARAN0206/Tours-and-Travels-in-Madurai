import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Sparkles } from 'lucide-react';
import { MotionReveal } from './MotionPrimitives';

const GALLERY_IMAGES = [
  {
    title: "Madurai Meenakshi Amman Temple Gopuram",
    category: "Temples",
    image: "/assets/meenakshi_desktop-rXmMbe3C.png"
  },
  {
    title: "Pamban Sea Bridge, Rameswaram",
    category: "Heritage Places",
    image: "/assets/rameswaram_desktop-Smi7NAmq.png"
  },
  {
    title: "Kodaikanal Star Lake & Misty Hills",
    category: "Hill Stations",
    image: "/assets/kodaikanal_bg-DYfAj6yH.png"
  },
  {
    title: "Thirumalai Nayakkar Mahal Historic Pillars",
    category: "Heritage Places",
    image: "/assets/thirumalai_mahal_bg-69LFQREE.png"
  },
  {
    title: "Scenic Munnar Tea Gardens & Valleys",
    category: "Hill Stations",
    image: "/assets/munnar_bg-DQsgX-50.png"
  },
  {
    title: "Queen of Hill Stations Ooty",
    category: "Hill Stations",
    image: "/assets/ooty_bg-DKq4a8co.png"
  },
  {
    title: "Kanyakumari Sunset & Vivekananda Rock",
    category: "Heritage Places",
    image: "/assets/kanyakumari_bg-CP4UNYS-.png"
  },
  {
    title: "Thanjavur Brihadisvara Temple",
    category: "Temples",
    image: "/assets/thanjavur_bg-953E5M5D.png"
  }
];

export default function Gallery({ lang }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Temples', 'Hill Stations', 'Heritage Places'];

  const filtered = activeFilter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-ambient-mesh border-t border-slate-200 relative overflow-hidden">
      
      {/* Ambient background glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <MotionReveal className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 text-xs font-black uppercase tracking-wider mb-3 shadow-md">
            <Camera className="w-3.5 h-3.5 fill-slate-950" />
            <span>{lang === 'ta' ? 'சுற்றுலா புகைப்படங்கள்' : 'Tour & Destination Gallery'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            {lang === 'ta' ? 'அழகிய நினைவுகள் & இடங்கள்' : 'Captivating Sights of South India'}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto rounded-full my-4" />
          <p className="mt-2 text-slate-600 text-base sm:text-lg font-medium">
            {lang === 'ta'
              ? 'எங்கள் டாக்ஸியில் பயணம் செய்த வாடிக்கையாளர்களின் அனுபவங்கள் மற்றும் முக்கிய இடங்கள்.'
              : 'Glimpses of heritage temples, mist-covered mountain tops, and historical monuments.'}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`relative px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-colors cursor-pointer ${
                  activeFilter === cat
                    ? 'text-slate-950'
                    : 'bg-white/80 text-slate-700 border-2 border-slate-200/90 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {activeFilter === cat && (
                  <motion.span
                    layoutId="gallery-cat-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-gradient-to-r from-amber-500 to-yellow-400 rounded-2xl shadow-md"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </MotionReveal>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-64 rounded-3xl overflow-hidden bg-slate-900 border-2 border-slate-200 hover:border-amber-400 shadow-md hover:shadow-2xl transition-shadow duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-40 group-hover:opacity-65 transition-opacity" />
                
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-black text-amber-300 uppercase tracking-widest bg-slate-950/80 backdrop-blur-sm px-2.5 py-0.5 rounded-md border border-amber-400/30">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-black text-white mt-1 drop-shadow group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
