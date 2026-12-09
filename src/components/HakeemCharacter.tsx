export type Mood = 'welcome' | 'listen' | 'think' | 'talk'

export function HakeemCharacter({ mood, caption }: { mood: Mood; caption: string }) {
  return (
    <figure className="flex flex-col items-center">
      <svg viewBox="0 0 320 420" className={`hakeem-svg mood-${mood} h-56 w-auto sm:h-72 lg:h-80`} role="img" aria-label={caption}>
        <defs>
          <filter id="eyeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f4fbf8" />
          </linearGradient>
        </defs>
        <ellipse cx="160" cy="392" rx="78" ry="14" fill="#008f65" opacity="0.12" />
        <g className="think-dots">
          <circle cx="214" cy="46" r="5" fill="#008f65" />
          <circle cx="230" cy="34" r="4" fill="#006b4f" />
          <circle cx="246" cy="24" r="3" fill="#7ddec0" />
        </g>
        <g className="sound">
          <path d="M58 150c-16 10-16 34 0 44" fill="none" stroke="#008f65" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 140c-24 16-24 58 0 74" fill="none" stroke="#008f65" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </g>
        <g className="head">
          <path d="M160 58v-22" stroke="#006b4f" strokeWidth="4" strokeLinecap="round" />
          <circle className="eye-glow" cx="160" cy="30" r="7" fill="#5dffc2" filter="url(#eyeGlow)" />
          <rect x="86" y="70" width="148" height="128" rx="52" fill="#fff" stroke="#006b4f" strokeWidth="4" />
          <rect x="104" y="104" width="112" height="48" rx="22" fill="#044c38" />
          <g className="blink">
            <circle className="eye-glow" cx="136" cy="128" r="12" fill="#b8ffe4" filter="url(#eyeGlow)" />
            <circle className="eye-glow" cx="184" cy="128" r="12" fill="#b8ffe4" filter="url(#eyeGlow)" />
            <circle className="pupil-l" cx="136" cy="128" r="5" fill="#06382c" />
            <circle className="pupil-r" cx="184" cy="128" r="5" fill="#06382c" />
          </g>
          <path className="smile" d="M140 164c8 10 32 10 40 0" fill="none" stroke="#006b4f" strokeWidth="4" strokeLinecap="round" />
          <circle cx="112" cy="158" r="6" fill="#9fe0c8" />
          <circle cx="208" cy="158" r="6" fill="#9fe0c8" />
          <circle cx="78" cy="132" r="10" fill="#fff" stroke="#008f65" strokeWidth="3" />
          <circle cx="242" cy="132" r="10" fill="#fff" stroke="#008f65" strokeWidth="3" />
        </g>
        <path d="M118 196h84l18 28H100l18-28Z" fill="#008f65" />
        <path d="M78 230c8 92 18 150 82 160 64-10 74-68 82-160 4-18-18-28-40-28H118c-22 0-44 10-40 28Z" fill="url(#coat)" stroke="#d7ebe3" />
        <path d="M160 214v150" stroke="#e7f4ee" strokeWidth="10" />
        <path d="M132 250h56" stroke="#008f65" strokeWidth="8" strokeLinecap="round" />
        <circle cx="160" cy="286" r="5" fill="#008f65" />
        <circle cx="160" cy="312" r="5" fill="#008f65" />
        <rect x="118" y="332" width="36" height="22" rx="6" fill="#ddf3e9" stroke="#008f65" />
        <path d="M130 343h12M136 337v12" stroke="#006b4f" strokeWidth="2" strokeLinecap="round" />
        <path d="M126 214c-18 24-30 48-24 78" fill="none" stroke="#5c6b73" strokeWidth="5" strokeLinecap="round" />
        <path d="M194 214c18 24 30 48 24 78" fill="none" stroke="#5c6b73" strokeWidth="5" strokeLinecap="round" />
        <circle cx="168" cy="292" r="16" fill="#fff" stroke="#008f65" strokeWidth="4" />
        <circle cx="168" cy="292" r="6" fill="#006b4f" />
        <g className="arm-wave">
          <path d="M214 248c28 8 48 2 62-22" fill="none" stroke="#f7fffb" strokeWidth="18" strokeLinecap="round" />
          <path d="M214 248c28 8 48 2 62-22" fill="none" stroke="#d7ebe3" strokeWidth="10" strokeLinecap="round" />
          <circle cx="276" cy="220" r="12" fill="#fff" stroke="#006b4f" strokeWidth="3" />
        </g>
        <path d="M108 252c-30 16-40 48-28 74" fill="none" stroke="#f4fbf8" strokeWidth="18" strokeLinecap="round" />
        <path d="M108 252c-30 16-40 48-28 74" fill="none" stroke="#d7ebe3" strokeWidth="10" strokeLinecap="round" />
        <circle cx="78" cy="330" r="12" fill="#fff" stroke="#006b4f" strokeWidth="3" />
      </svg>
      <figcaption className="mt-1 rounded-full bg-pharma-light px-4 py-1 text-sm font-semibold text-pharma-dark">{caption}</figcaption>
    </figure>
  )
}
