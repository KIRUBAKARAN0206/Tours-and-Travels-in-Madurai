import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { CITIES } from '../data/constants';

export default function CityAutocomplete({
  value,
  onChange,
  placeholder = 'Type city or place...',
  excludeCity = '',
  className = '',
  required = false
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const suggestions = useMemo(() => {
    const q = (value || '').trim().toLowerCase();
    const pool = CITIES.filter(
      (c) => !excludeCity || c.toLowerCase() !== excludeCity.trim().toLowerCase()
    );
    if (!q) return pool.slice(0, 10);

    const startsWith = pool.filter((c) => c.toLowerCase().startsWith(q));
    if (startsWith.length > 0) return startsWith;

    return pool.filter((c) => c.toLowerCase().includes(q));
  }, [value, excludeCity]);

  return (
    <div ref={wrapRef} className="relative">
      <div className="relative">
        <MapPin className="w-3.5 h-3.5 text-amber-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          required={required}
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          className={`w-full pl-8 pr-7 ${className}`}
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setOpen(true);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
            aria-label="Clear place"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 mt-1 max-h-48 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1 text-left">
          {suggestions.map((city) => (
            <li key={city}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(city);
                  setOpen(false);
                }}
                className="w-full px-3 py-2 text-xs font-bold text-slate-800 hover:bg-amber-50 hover:text-amber-700 flex items-center space-x-2 text-left cursor-pointer"
              >
                <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                <span>{city}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
