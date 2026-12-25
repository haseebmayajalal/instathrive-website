import React from 'react';
import { SITE_CONFIG } from '../constants/site';

export default function Logo({ variant = 'dark', className = '' }) {
  const isOnDarkSurface = variant === 'light';

  if (isOnDarkSurface) {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/15 ${className}`}
      >
        <img
          src="/instathrive-logo.jpg"
          alt={`${SITE_CONFIG.firmName} — ${SITE_CONFIG.slogan}`}
          width="118"
          height="40"
          loading="lazy"
          decoding="async"
          className="h-9 w-auto object-contain sm:h-10"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/instathrive-logo.jpg"
        alt={`${SITE_CONFIG.firmName} — ${SITE_CONFIG.slogan}`}
        width="130"
        height="44"
        fetchPriority="high"
        decoding="async"
        className="h-10 w-auto object-contain sm:h-11"
      />
    </span>
  );
}
