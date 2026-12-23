import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const parseNum = (val) => parseInt(String(val).replace(/[^\d]/g, ''), 10) || 0;

export default function ScrollFleetShowcase({ vehicles = [] }) {
  const trackRef = useRef(null);
  const carRefs = useRef([]);
  const navigate = useNavigate();
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const count = vehicles.length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el || count === 0) return undefined;
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight - 80;
      const h = el.offsetHeight - vh;
      if (h <= 0) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -50 || rect.top > window.innerHeight + 50) return;

      const p = clamp(-(rect.top - 80) / h, 0, 1);
      const pos = p * (count - 1);
      const spread = Math.min(window.innerWidth * 0.56, 520);

      carRefs.current.forEach((img, idx) => {
        if (!img) return;
        const delta = idx - pos;
        const abs = Math.abs(delta);
        if (abs > 2.2) {
          img.style.visibility = 'hidden';
          return;
        }
        img.style.visibility = 'visible';
        img.style.transform = `translate3d(${(delta * spread).toFixed(1)}px,0,0) scale(${(
          1.08 -
          clamp(abs, 0, 1) * 0.38
        ).toFixed(3)})`;
        img.style.opacity = clamp(1 - abs * 0.4, 0, 1).toFixed(3);
        img.style.zIndex = 10 - Math.round(abs * 3);
      });

      const nearest = Math.round(pos);
      setActiveIdx((prev) => (prev === nearest ? prev : nearest));
      setProgress(p);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count]);

  if (count === 0) return null;

  const active = vehicles[activeIdx] || vehicles[0];
  const seatsNum = parseNum(String(active.seatsCount).split('-').pop());
  const bagsNum = parseNum(active.bagsCount);
  const priceNum = parseNum(active.price);

  return (
    <div className="st-t" ref={trackRef} style={{ height: `${count * 85 + 100}vh` }}>
      <div className="st-s ps-fleet">
        <div key={active.category} className="ps-bgword">
          {active.category}
        </div>
        <div className="ps-head">
          <span className="st-k">Our fleet</span>
          <h2 className="st-h" style={{ color: '#fff' }}>
            Pick your <em>perfect ride</em>
          </h2>
        </div>

        <div className="ps-cars">
          {vehicles.map((v, idx) => (
            <img
              key={v.id}
              ref={(el) => {
                carRefs.current[idx] = el;
              }}
              src={v.carPhoto}
              alt={v.name}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
        </div>

        <div key={active.id} className="ps-spec">
          <h3>{active.name}</h3>
          <small>
            {active.category} · {active.ac}
          </small>
          <div className="ps-bars">
            <label>
              Seats
              <i>
                <b style={{ width: clamp(seatsNum / 18, 0.08, 1) * 100 + '%' }} />
              </i>
              <em>{active.seatsCount}</em>
            </label>
            <label>
              Luggage
              <i>
                <b style={{ width: clamp(bagsNum / 15, 0.1, 1) * 100 + '%' }} />
              </i>
              <em>{active.bagsCount}</em>
            </label>
            <label>
              Rate
              <i>
                <b style={{ width: clamp(priceNum / 30, 0.15, 1) * 100 + '%' }} />
              </i>
              <em>{active.price}</em>
            </label>
          </div>
          <button
            type="button"
            className="st-btn"
            style={{
              position: 'static',
              opacity: 1,
              pointerEvents: 'auto',
              display: 'inline-block',
              marginTop: 10
            }}
            onClick={() => {
              navigate(`/book?vehicleId=${active.id}`);
              window.scrollTo(0, 0);
            }}
          >
            Book this vehicle →
          </button>
        </div>

        <div className="ps-dots">
          {vehicles.map((v, idx) => (
            <span key={v.id} className={idx === activeIdx ? 'on' : ''} />
          ))}
          <i style={{ width: progress * 100 + '%' }} />
        </div>
      </div>
    </div>
  );
}
