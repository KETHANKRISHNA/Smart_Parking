import React from 'react';

// A top-down parking lot drawn in SVG: parked cars, free bays that glow, one chosen bay, and a car driving in.
// Purely decorative (aria-hidden); it is the hero's "product shot".
const BAY_W = 46;
const LEFT = 18;
const TOP_Y = 24;
const BOTTOM_Y = 206;
const BAY_H = 74;

const PALETTE = ['#f8fafc', '#38bdf8', '#f43f5e', '#fbbf24', '#a78bfa', '#94a3b8', '#34d399', '#fb923c'];

// state per bay: car colour index (occupied) or 'free' | 'pick' | 'ev'
const TOP_ROW = [0, 'free', 2, 4, 1, 'free', 3, 5];
const BOTTOM_ROW = [6, 3, 'free', 'pick', 5, 'ev', 0, 2];

const Car = ({ color, flip = false }) => (
  <g transform={flip ? 'rotate(180)' : undefined}>
    <rect x="-15" y="-29" width="30" height="58" rx="10" fill={color} />
    <rect x="-11" y="-13" width="22" height="26" rx="6" fill="rgba(15,23,42,0.38)" />
    <rect x="-10" y="-19" width="20" height="8" rx="3" fill="rgba(255,255,255,0.4)" />
    <rect x="-10" y="13" width="20" height="5" rx="2" fill="rgba(15,23,42,0.3)" />
    <circle cx="-9" cy="-27" r="2.4" fill="#fef08a" />
    <circle cx="9" cy="-27" r="2.4" fill="#fef08a" />
  </g>
);

const Bay = ({ index, y, state, nose }) => {
  const x = LEFT + index * BAY_W;
  const cx = x + BAY_W / 2;
  const cy = y + BAY_H / 2;
  const occupied = typeof state === 'number';
  const stroke = state === 'pick' ? '#60a5fa' : state === 'free' ? '#34d399' : state === 'ev' ? '#fbbf24' : 'rgba(255,255,255,0.28)';
  return (
    <g>
      <rect
        x={x + 3}
        y={y}
        width={BAY_W - 6}
        height={BAY_H}
        rx="6"
        fill={state === 'pick' ? 'rgba(59,130,246,0.28)' : 'rgba(255,255,255,0.03)'}
        stroke={stroke}
        strokeWidth={occupied ? 1 : 1.6}
        strokeDasharray={occupied ? undefined : '5 4'}
        className={state === 'free' || state === 'ev' ? 'hero-pulse' : undefined}
      />
      {occupied && (
        <g transform={`translate(${cx} ${cy})`}>
          <Car color={PALETTE[state]} flip={nose === 'down'} />
        </g>
      )}
      {state === 'pick' && (
        <g transform={`translate(${cx} ${cy})`}>
          <circle r="16" fill="#2563eb" />
          <text textAnchor="middle" y="6" fontSize="17" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans, system-ui, sans-serif">P</text>
        </g>
      )}
      {state === 'ev' && (
        <path transform={`translate(${cx} ${cy})`} d="M3 -15 L-9 3 H-1 L-4 15 L9 -4 H1 Z" fill="#fbbf24" />
      )}
      {state === 'free' && (
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize="12" fontWeight="700" fill="#34d399" fontFamily="Plus Jakarta Sans, system-ui, sans-serif">FREE</text>
      )}
    </g>
  );
};

export const HeroLot = ({ className = '' }) => (
  <svg viewBox="0 0 400 300" className={className} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="lot-asphalt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1e293b" />
        <stop offset="1" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="lot-beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fef9c3" stopOpacity="0.55" />
        <stop offset="1" stopColor="#fef9c3" stopOpacity="0" />
      </linearGradient>
      <clipPath id="lot-clip"><rect width="400" height="300" rx="20" /></clipPath>
    </defs>

    <g clipPath="url(#lot-clip)">
      <rect width="400" height="300" fill="url(#lot-asphalt)" />

      {/* lane markings */}
      <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeDasharray="14 12" />
      {[110, 250, 330].map((x) => (
        <path key={x} d={`M${x} 142 l12 8 l-12 8`} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      ))}

      {TOP_ROW.map((state, i) => <Bay key={`t${i}`} index={i} y={TOP_Y} state={state} nose="down" />)}
      {BOTTOM_ROW.map((state, i) => <Bay key={`b${i}`} index={i} y={BOTTOM_Y} state={state} nose="up" />)}

      {/* a car driving in along the lane */}
      <g transform="translate(0 124)">
        <g className="hero-drive">
          <polygon points="30,-9 130,-34 130,34 30,9" fill="url(#lot-beam)" />
          <g transform="rotate(90)"><Car color="#60a5fa" /></g>
        </g>
      </g>
    </g>
  </svg>
);
