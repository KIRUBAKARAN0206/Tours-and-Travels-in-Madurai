import React from 'react';

export default function BrandLogo({ variant = 'navbar' }) {
  const isFooter = variant === 'footer';
  const isSplash = variant === 'splash';

  if (isSplash) {
    return (
      <div className="flex flex-col items-center justify-center select-none text-center space-y-3 animate-float">
        {/* Custom Temple + Highway Emblem */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-slate-900/90 border-2 border-amber-400/80 shadow-[0_0_40px_rgba(245,158,11,0.45)] flex items-center justify-center p-3">
          <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-md" aria-hidden="true">
            <defs>
              <linearGradient id="splashGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <path d="M32 7 L25 18 L39 18 Z M23 20 L41 20 L43 29 L21 29 Z M19 31 L45 31 L47 42 L17 42 Z" fill="url(#splashGold)" />
            <path d="M29 42 L29 35 C29 33 35 33 35 35 L35 42 Z" fill="#0f172a" />
            <path d="M9 50 Q32 42 55 50" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <path d="M15 55 Q32 48 49 55" fill="none" stroke="url(#splashGold)" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            Tours and Travels{' '}
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              in Madurai
            </span>
          </h1>
          <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-amber-300/95">
            Travel with Trust
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2.5 sm:space-x-3 select-none shrink-0 py-1 group">
      {/* Crisp Custom Emblem: Temple Gopuram + Highway */}
      <div
        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center p-1.5 shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-md ${
          isFooter
            ? 'bg-slate-900 border border-amber-400/50'
            : 'bg-slate-950 border border-amber-400/60'
        }`}
      >
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="navGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <path d="M32 8 L25 18 L39 18 Z M23 20 L41 20 L43 29 L21 29 Z M19 31 L45 31 L47 42 L17 42 Z" fill="url(#navGold)" />
          <path d="M29 42 L29 35 C29 33 35 33 35 35 L35 42 Z" fill="#0f172a" />
          <path d="M9 50 Q32 42 55 50" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M15 55 Q32 48 49 55" fill="none" stroke="url(#navGold)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Crisp Brand Typography */}
      <div className="flex flex-col leading-tight min-w-0">
        <span
          className={`text-sm xs:text-base sm:text-lg font-black tracking-tight truncate ${
            isFooter ? 'text-white' : 'text-slate-950'
          }`}
        >
          Tours and Travels
        </span>
        <span className="text-[11px] sm:text-xs font-extrabold tracking-wide uppercase flex items-center space-x-1">
          <span className="text-amber-500">in Madurai</span>
          <span className={isFooter ? 'text-slate-500 hidden sm:inline' : 'text-slate-300 hidden sm:inline'}>•</span>
          <span className={`hidden sm:inline text-[10px] font-bold ${isFooter ? 'text-slate-400' : 'text-slate-500'}`}>
            Travel with Trust
          </span>
        </span>
      </div>
    </div>
  );
}
