export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden="true">
      <div className="absolute inset-6 rounded-full bg-pharma-light/80 blur-2xl" />
      <svg viewBox="0 0 420 420" className="relative h-full w-full">
        <defs>
          <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7ddec0" />
            <stop offset="1" stopColor="#008f65" />
          </linearGradient>
          <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f3fbf7" />
          </linearGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#006b4f" floodOpacity="0.12" />
          </filter>
        </defs>
        <circle cx="210" cy="210" r="168" fill="#ddf3e9" />
        <circle cx="210" cy="210" r="128" fill="none" stroke="#008f65" strokeOpacity="0.25" strokeDasharray="6 10" />
        <g className="float-slow">
          <rect x="78" y="96" width="264" height="196" rx="36" fill="url(#panel)" filter="url(#soft)" />
          <path d="M110 168h200" stroke="#e3eee8" strokeWidth="8" strokeLinecap="round" />
          <path className="ecg" d="M110 168h36l14-28 18 56 16-40 14 12h102" fill="none" stroke="#008f65" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="110" y="206" width="100" height="46" rx="16" fill="#ddf3e9" />
          <text x="160" y="235" textAnchor="middle" fill="#006b4f" fontSize="16" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            AREF
          </text>
          <circle className="node-pulse" cx="250" cy="220" r="6" fill="#008f65" />
          <circle className="node-pulse" cx="286" cy="236" r="5" fill="#006b4f" />
          <circle className="node-pulse" cx="318" cy="214" r="4" fill="#7ddec0" />
          <path d="M250 220l36 16 32-22" fill="none" stroke="#008f65" strokeOpacity="0.6" />
        </g>
        <g className="float-slower">
          <g transform="translate(292 78) rotate(28)">
            <rect x="0" y="0" width="78" height="28" rx="14" fill="url(#leaf)" />
            <path d="M39 0v28" stroke="white" strokeOpacity="0.8" />
          </g>
          <g transform="translate(8 312)">
            <circle cx="36" cy="36" r="36" fill="#fff" />
            <path d="M36 18v36M24 30h24" stroke="#008f65" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  )
}
