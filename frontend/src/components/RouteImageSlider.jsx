import React, { useEffect, useState } from 'react';

const MADURAI_ORIGIN_IMAGES = {
  'madurai-rameswaram': '/images/hero/meenakshi_amman_temple.webp',
  'madurai-coimbatore': '/images/hero/thirumalai_nayakkar_mahal.webp',
  'madurai-kanyakumari': '/images/hero/meenakshi_gopuram_sunset.webp',
  'madurai-chennai': '/images/hero/madurai_skyline.webp',
  'madurai-bangalore': '/images/hero/madurai_city_by_night.webp',
  'madurai-trichy': '/images/hero/meenakshi_amman_temple.webp',
  'madurai-salem': '/images/hero/madurai_skyline.webp',
  'madurai-pondicherry': '/images/hero/thirumalai_nayakkar_mahal.webp',
  'madurai-trivandrum': '/images/hero/meenakshi_gopuram_sunset.webp'
};

export default function RouteImageSlider({ route, heightClass = 'h-40', staggerMs = 0 }) {
  const originImg = MADURAI_ORIGIN_IMAGES[route.id] || '/images/hero/meenakshi_amman_temple.webp';
  const destImg = route.image;
  const slides = [
    { src: originImg, city: route.from },
    { src: destImg, city: route.to }
  ];

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => (prev + 1) % 2);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${heightClass} overflow-hidden select-none`}>
      <div
        className="flex w-[200%] h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(${idx === 0 ? '0%' : '-50%'})` }}
      >
        {slides.map((s) => (
          <div key={s.city} className="w-1/2 h-full relative shrink-0">
            <img
              src={s.src}
              alt={`${route.from} to ${route.to} - ${s.city}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent pointer-events-none" />

      {/* Current slide city badge + swipe dots */}
      <div className="absolute top-2.5 right-2.5 flex items-center space-x-1.5 bg-slate-950/75 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
        <span className="text-[10px] font-black text-amber-300 tracking-wide">
          {slides[idx].city}
        </span>
        <div className="flex items-center space-x-1">
          {[0, 1].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setIdx(dot);
              }}
              aria-label={`Show ${slides[dot].city}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === dot ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
