import React, { useId } from 'react';

const P_PATH = 'M25 52V20H34a9 9 0 0 1 0 18H25';

/**
 * The SmartPark mark: a bold "P" with a glowing orbit ring that passes behind and in front of it
 * (a connected, always-live system) and a green "space available" dot, on an indigo-violet tile.
 * Same artwork as /logo-mark.svg; the browser tab uses the simplified /favicon.svg (no ring) so it stays crisp at 16px.
 */
export const LogoMark = ({ className = 'w-10 h-10' }) => {
  const uid = useId().replace(/:/g, '');
  const id = (name) => `${uid}-${name}`;
  const ref = (name) => `url(#${id(name)})`;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id('bg')} x1="4" y1="0" x2="60" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="0.5" stopColor="#5b21b6" />
          <stop offset="1" stopColor="#1e1065" />
        </linearGradient>
        <radialGradient id={id('glow')} cx="0.1" cy="1" r="0.85">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.55" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('gloss')} cx="0.2" cy="0" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('p')} x1="0" y1="12" x2="0" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9d6ff" />
        </linearGradient>
        <linearGradient id={id('ring')} x1="-27" y1="0" x2="27" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#67e8f9" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#a5f3fc" />
        </linearGradient>
        <clipPath id={id('front')}>
          <rect x="-40" y="0" width="80" height="30" />
        </clipPath>
      </defs>

      {/* tile */}
      <rect width="64" height="64" rx="15" fill={ref('bg')} />
      <rect width="64" height="64" rx="15" fill={ref('glow')} />
      <rect width="64" height="64" rx="15" fill={ref('gloss')} />
      <rect x="0.5" y="0.5" width="63" height="63" rx="14.5" fill="none" stroke="#fff" strokeOpacity="0.18" />

      {/* orbit ring, back half (behind the P) */}
      <g transform="translate(32 33) rotate(-24)">
        <ellipse rx="27" ry="8.5" fill="none" stroke={ref('ring')} strokeWidth="2" />
      </g>

      {/* the letter P: one thick rounded stroke */}
      <g transform="translate(-2 -4)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={P_PATH} stroke="#160a4d" strokeOpacity="0.28" strokeWidth="7.5" transform="translate(0 2)" />
        <path d={P_PATH} stroke={ref('p')} strokeWidth="7.5" />
      </g>

      {/* orbit ring, front half (in front of the P) and the arriving dot */}
      <g transform="translate(32 33) rotate(-24)">
        <g clipPath={ref('front')} fill="none">
          <ellipse rx="27" ry="8.5" stroke="#2a1580" strokeWidth="4.2" />
          <ellipse rx="27" ry="8.5" stroke={ref('ring')} strokeWidth="2" />
        </g>
        <circle cx="25.4" cy="2.9" r="3.8" fill="#34d399" stroke="#fff" strokeWidth="1.7" />
      </g>
    </svg>
  );
};

/** Mark plus wordmark. `tone="dark"` is for dark backgrounds (sidebar, footer). */
export const Logo = ({ tone = 'light', markClass = 'w-9 h-9', textClass = 'text-xl' }) => {
  const dark = tone === 'dark';
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className={`${markClass} shrink-0 drop-shadow-[0_4px_12px_rgba(91,33,182,0.4)]`} />
      <span className={`${textClass} font-extrabold tracking-[-0.03em] leading-none ${dark ? 'text-white' : 'text-slate-900'}`}>
        Smart
        <span
          className={`bg-gradient-to-r bg-clip-text text-transparent ${
            dark ? 'from-cyan-300 to-violet-300' : 'from-indigo-600 to-violet-600'
          }`}
        >
          Park
        </span>
      </span>
    </span>
  );
};
