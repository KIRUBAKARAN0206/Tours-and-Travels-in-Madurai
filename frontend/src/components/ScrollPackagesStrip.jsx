import React, { useEffect, useRef, useState } from 'react';
import { BUSINESS_INFO } from '../data/constants';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export default function ScrollPackagesStrip({ packages = [] }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const barRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track || packages.length === 0) return undefined;

    const syncHeight = () => {
      const target = track.scrollWidth - window.innerWidth + (window.innerHeight - 80) + 60;
      if (Math.abs(wrap.offsetHeight - target) > 4) {
        wrap.style.height = target + 'px';
      }
    };

    let ticking = false;
    const update = () => {
      ticking = false;
      syncHeight();
      const vh = window.innerHeight - 80;
      const h = wrap.offsetHeight - vh;
      if (h <= 0) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.bottom < -50 || rect.top > window.innerHeight + 50) return;

      const p = clamp(-(rect.top - 80) / h, 0, 1);
      const vw = window.innerWidth;
      track.style.transform = `translateX(${-p * (track.scrollWidth - vw)}px)`;

      let closest = 0;
      let minDist = 1e9;
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const r = card.getBoundingClientRect();
        const center = r.left + r.width / 2;
        const dist = Math.abs(center - vw / 2);
        if (dist < minDist) {
          minDist = dist;
          closest = idx;
        }
        const ratio = clamp(dist / (vw * 0.6), 0, 1);
        card.style.transform = `scale(${1 - ratio * 0.1})`;
        card.style.opacity = 1 - ratio * 0.35;
        const bg = card.firstChild;
        if (bg) {
          bg.style.transform = `translateX(${(center - vw / 2) * -0.12}px) scale(1.25)`;
        }
      });

      setActiveIdx((prev) => (prev === closest ? prev : closest));
      if (barRef.current) {
        barRef.current.style.width = p * 100 + '%';
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    syncHeight();
    const timer = setTimeout(syncHeight, 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncHeight);
    update();

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncHeight);
    };
  }, [packages.length]);

  if (packages.length === 0) return null;

  const openWhatsApp = (pkg) => {
    const msg = `Hi Tours and Travels in Madurai, I am interested in the package: *${pkg.title}* (${pkg.duration}). Please share details and availability.`;
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="st-t" ref={wrapRef} style={{ height: '600vh' }}>
      <div className="st-s ps-pk">
        <div className="ps-head">
          <span className="st-k">Handpicked packages</span>
          <h2 className="st-h" style={{ color: '#fff' }}>
            Scroll through <em>your next getaway</em>
          </h2>
        </div>

        <div className="ps-track" ref={trackRef}>
          {packages.map((pkg, idx) => (
            <article
              key={pkg.id}
              className={`ps-pc ${idx === activeIdx ? 'on' : ''}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
            >
              <div className="ps-pi" style={{ backgroundImage: `url(${pkg.image})` }} />
              <div className="ps-po" />
              <div className="ps-pt">
                <span className="ps-tag">
                  ★ {pkg.rating} · {pkg.category}
                </span>
                <h3>{pkg.title}</h3>
                <small>{pkg.duration}</small>
                <ul>
                  {pkg.places.slice(0, 4).map((place, pIdx) => (
                    <li key={place} style={{ '--k': pIdx }}>
                      {place}
                    </li>
                  ))}
                </ul>
                <div className="ps-pb">
                  <b>From {pkg.price}</b>
                  <button type="button" onClick={() => openWhatsApp(pkg)}>
                    Enquire on WhatsApp
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="ps-pg">
          <i ref={barRef} />
        </div>
      </div>
    </div>
  );
}
