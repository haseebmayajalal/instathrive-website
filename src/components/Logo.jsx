import React from 'react';
import { SITE_CONFIG } from '../constants/site';

export default function Logo({ variant = 'dark', className = '' }) {
  const isOnDarkSurface = variant === 'light';

  // Seamless transparent dark-mode SVG wordmark echoing the InstaThrive logo (zero white sticker box)
  if (isOnDarkSurface) {
    return (
      <span
        className={`inline-flex items-center select-none ${className}`}
        aria-label={`${SITE_CONFIG.firmName} — ${SITE_CONFIG.slogan}`}
      >
        <svg
          width="172"
          height="48"
          viewBox="0 0 260 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-11 w-auto"
          role="img"
          aria-hidden="true"
        >
          {/* Italic wordmark matching InstaThrive identity */}
          <text
            x="4"
            y="40"
            fill="#FFFFFF"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="34"
            letterSpacing="-1"
          >
            InstaThri
          </text>
          {/* Crimson growth arrow V */}
          <path
            d="M168 18 L178 40 L199 10"
            stroke="#EF4444"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M189 10 L201 8.5 L199.5 20.5"
            stroke="#EF4444"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="202"
            y="40"
            fill="#FFFFFF"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="34"
            letterSpacing="-1"
          >
            e
          </text>
          {/* Sweeping crimson arc */}
          <path
            d="M6 51 C76 41 164 41 224 51"
            stroke="#D91119"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Tagline */}
          <text
            x="56"
            y="66"
            fill="#CBD5E1"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="600"
            fontStyle="italic"
            fontSize="13.5"
            letterSpacing="0.2"
          >
            File it, and grow
          </text>
        </svg>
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
