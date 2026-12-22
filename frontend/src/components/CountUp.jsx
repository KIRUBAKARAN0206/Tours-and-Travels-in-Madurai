import { useEffect, useState } from 'react';

export default function CountUp({ to, dec = 0, suffix = '', comma = false, dur = 1800 }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let rafId;
    let startTime;
    let cancelled = false;
    let observer;

    const startAnim = () => {
      const step = (ts) => {
        if (!startTime) startTime = ts;
        const progress = Math.min(1, (ts - startTime) / dur);
        setVal(to * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1 && !cancelled) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    if (document.body.classList.contains('go')) {
      startAnim();
    } else {
      observer = new MutationObserver(() => {
        if (document.body.classList.contains('go')) {
          observer.disconnect();
          startAnim();
        }
      });
      observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }

    return () => {
      cancelled = true;
      if (observer) observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [to, dur]);

  const formatted = val.toFixed(dec);
  return (
    <>
      {comma ? Number(formatted).toLocaleString('en-IN') : formatted}
      {suffix}
    </>
  );
}
