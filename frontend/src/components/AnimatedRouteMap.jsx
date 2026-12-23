import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

const ROUTE_PATH_D =
  'M30 430 C170 430 150 290 300 300 S430 140 560 170 S700 360 820 270 S900 120 975 150';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export default function AnimatedRouteMap({ routes = [] }) {
  const wrapRef = useRef(null);
  const bgPathRef = useRef(null);
  const progPathRef = useRef(null);
  const carRef = useRef(null);
  const totalLenRef = useRef(1);

  const sortedRoutes = useMemo(
    () => [...routes].sort((a, b) => parseInt(a.distance, 10) - parseInt(b.distance, 10)),
    [routes]
  );

  const [pins, setPins] = useState([]);
  const [activeStop, setActiveStop] = useState(-1);

  useLayoutEffect(() => {
    const pathEl = bgPathRef.current;
    const progEl = progPathRef.current;
    if (!pathEl || !progEl || sortedRoutes.length === 0) return;

    const totalLen = pathEl.getTotalLength();
    totalLenRef.current = totalLen;
    setPins(
      sortedRoutes.map((_, idx) => {
        const f = ((idx + 1) / sortedRoutes.length) * 0.96;
        const pt = pathEl.getPointAtLength(totalLen * f);
        return { x: pt.x, y: pt.y, f };
      })
    );
    progEl.style.strokeDasharray = String(totalLen);
    progEl.style.strokeDashoffset = String(totalLen);
  }, [sortedRoutes]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || sortedRoutes.length === 0) return undefined;
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight - 80;
      const h = wrap.offsetHeight - vh;
      if (h <= 0) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.bottom < -50 || rect.top > window.innerHeight + 50) return;

      const p = clamp(-(rect.top - 80) / h, 0, 1);
      const total = totalLenRef.current;
      const dist = p * total;
      const pathEl = bgPathRef.current;
      if (!pathEl || !progPathRef.current || !carRef.current) return;

      progPathRef.current.style.strokeDashoffset = String(total - dist);
      const prevPt = pathEl.getPointAtLength(Math.max(0, dist - 3));
      const nextPt = pathEl.getPointAtLength(Math.min(total, dist + 3));
      const curPt = pathEl.getPointAtLength(dist);
      const angle = (Math.atan2(nextPt.y - prevPt.y, nextPt.x - prevPt.x) * 180) / Math.PI;
      const forward = nextPt.x >= prevPt.x;
      carRef.current.setAttribute(
        'transform',
        `translate(${curPt.x} ${curPt.y}) ${
          forward ? `rotate(${angle}) scale(-1 1)` : `rotate(${angle - 180})`
        }`
      );

      let reached = -1;
      pins.forEach((pin, idx) => {
        if (p >= pin.f - 0.004) reached = idx;
      });
      setActiveStop((prev) => (prev === reached ? prev : reached));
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
  }, [pins, sortedRoutes.length]);

  if (sortedRoutes.length === 0) return null;

  const activeRoute = activeStop >= 0 ? sortedRoutes[activeStop] : null;

  return (
    <div className="st-t" ref={wrapRef} style={{ height: `${sortedRoutes.length * 46 + 100}vh` }}>
      <div className="st-s ps-map">
        <div className="ps-head">
          <span className="st-k">Route map</span>
          <h2 className="st-h" style={{ color: '#fff' }}>
            Drive from <em>Madurai</em> to anywhere
          </h2>
          <p>Scroll to ride along. Fixed, transparent fares at every stop.</p>
        </div>

        <svg
          className="ps-svg"
          viewBox="0 0 1000 520"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="psg" x1="0" x2="1">
              <stop offset="0" stopColor="#f59e0b" />
              <stop offset="1" stopColor="#fde047" />
            </linearGradient>
          </defs>
          <path ref={bgPathRef} d={ROUTE_PATH_D} className="ps-r0" />
          <path d={ROUTE_PATH_D} className="ps-rd" />
          <path ref={progPathRef} d={ROUTE_PATH_D} className="ps-r1" />
          <g>
            <circle cx="30" cy="430" r="9" className="ps-pin on" />
            <text x="30" y="458" className="ps-lb on" textAnchor="start">
              Madurai
            </text>
          </g>
          {pins.map((pin, idx) => (
            <g key={sortedRoutes[idx]?.id || idx} className={idx <= activeStop ? 'on' : ''}>
              <circle
                cx={pin.x}
                cy={pin.y}
                r="8"
                className={`ps-pin ${idx <= activeStop ? 'on' : ''} ${
                  idx === activeStop ? 'cur' : ''
                }`}
              />
              <text
                x={pin.x}
                y={pin.y + (idx % 2 ? 26 : -16)}
                className={`ps-lb ${idx <= activeStop ? 'on' : ''}`}
                textAnchor="middle"
              >
                {sortedRoutes[idx]?.to}
              </text>
            </g>
          ))}
          <g ref={carRef}>
            <image href="/images/cars/dzire.webp" x="-52" y="-56" width="104" height="62" />
          </g>
        </svg>

        <div key={activeStop} className="ps-card">
          {activeRoute ? (
            <>
              <div
                className="ps-cimg"
                style={{ backgroundImage: `url(${activeRoute.image})` }}
              />
              <div className="ps-cb">
                <b>
                  {activeRoute.from} <i>→</i> {activeRoute.to}
                </b>
                <small>
                  {activeRoute.distance} · {activeRoute.duration}
                </small>
                <div className="ps-fares">
                  <span>
                    Sedan <b>{activeRoute.sedanPrice}</b>
                  </span>
                  <span>
                    SUV <b>{activeRoute.suvPrice}</b>
                  </span>
                  <span>
                    Innova <b>{activeRoute.innovaPrice}</b>
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="ps-cb">
              <b>Madurai</b>
              <small>The temple city. Where every journey starts.</small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
