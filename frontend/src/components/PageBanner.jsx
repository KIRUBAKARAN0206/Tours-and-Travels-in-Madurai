import React from 'react';
import { Sparkles } from 'lucide-react';

export default function PageBanner({
  title,
  subtitle,
  badge = 'Tours & Travels in Madurai',
  bgImage = '/images/hero/meenakshi_gopuram_sunset.webp'
}) {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden bg-slate-950 text-white">
      <img
        src={bgImage}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-55 hdr-photo"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/50 to-slate-950/85" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{badge}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
