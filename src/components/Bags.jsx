function Bean({ x, y, color = '#221410' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-35)`}>
      <ellipse rx="9" ry="6" fill="none" stroke={color} strokeWidth="2.4" />
      <path d="M-6.2 4.1C-3 1 3 -4.1 6.2 -4.1" stroke={color} strokeWidth="2.4" strokeLinecap="round" fill="none" transform="rotate(35)" />
    </g>
  )
}

export function Bag({ origin, sub, labelColor, labelInk = '#221410', rot = 0, delay = 0, className = '' }) {
  return (
    <div
      className={`bag-in ${className}`}
      style={{
        '--bag-rot': `${rot}deg`,
        transform: `rotate(${rot}deg)`,
        animationDelay: `${delay}s`,
        filter: 'drop-shadow(6px 8px 0 rgba(34, 20, 16, 0.18))',
      }}
    >
      <svg viewBox="0 0 150 200" className="h-auto w-full" role="img" aria-label={`Пачка кофе ${origin}, ${sub}`}>
        {/* верхний запай */}
        <rect x="30" y="6" width="90" height="14" rx="3" fill="#b39669" />
        <line x1="38" y1="13" x2="112" y2="13" stroke="#8f744c" strokeWidth="2" strokeDasharray="3 4" />
        {/* тело пакета */}
        <path d="M30 20 H120 V172 Q120 190 102 190 H48 Q30 190 30 172 Z" fill="#c9ae83" />
        {/* тень справа */}
        <path d="M104 20 H120 V172 Q120 190 102 190 H96 Q104 186 104 172 Z" fill="#221410" opacity="0.1" />
        {/* этикетка */}
        <rect x="38" y="52" width="74" height="92" rx="6" fill={labelColor} />
        <Bean x={75} y={74} color={labelInk} />
        <text
          x="75"
          y="106"
          textAnchor="middle"
          fill={labelInk}
          fontSize="12.5"
          fontWeight="600"
          style={{ fontFamily: 'Oswald, sans-serif', textTransform: 'uppercase', letterSpacing: '0.3px' }}
        >
          {origin}
        </text>
        <text
          x="75"
          y="121"
          textAnchor="middle"
          fill={labelInk}
          fontSize="9"
          opacity="0.85"
          style={{ fontFamily: '"Golos Text", sans-serif' }}
        >
          {sub}
        </text>
        <text
          x="75"
          y="137"
          textAnchor="middle"
          fill={labelInk}
          fontSize="9"
          opacity="0.7"
          style={{ fontFamily: '"Golos Text", sans-serif' }}
        >
          250 г
        </text>
        {/* низ пакета */}
        <text
          x="75"
          y="168"
          textAnchor="middle"
          fill="#5f5145"
          fontSize="8"
          style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '2px' }}
        >
          ЗЕРНО
        </text>
      </svg>
    </div>
  )
}

export function StampBadge({ className = '' }) {
  return (
    <div className={`stamp-in ${className}`}>
      <div className="animate-spin-slow h-full w-full">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <path id="stamp-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
          </defs>
          <circle cx="50" cy="50" r="49" fill="#241511" />
          <circle cx="50" cy="50" r="44" fill="none" stroke="#f5eeda" strokeWidth="1.5" strokeDasharray="2 4" opacity="0.6" />
          <text
            fill="#f2a33a"
            style={{ fontSize: '9.2px', letterSpacing: '1.6px', fontWeight: 600, fontFamily: 'Oswald, sans-serif' }}
          >
            <textPath href="#stamp-circle">СВЕЖАЯ ОБЖАРКА ✦ ВТ И ПТ ✦</textPath>
          </text>
        </svg>
      </div>
      <svg viewBox="0 0 32 32" fill="none" className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="12" ry="8" transform="rotate(-35 16 16)" stroke="#e8622a" strokeWidth="2.4" />
        <path d="M9 22.5C12.8 18.7 19.2 12.3 23 8.5" stroke="#e8622a" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export function BeanCrumbs({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <g transform="translate(20 24) rotate(-20)">
        <ellipse rx="10" ry="6.5" stroke="#c74e1d" strokeWidth="2.2" />
        <path d="M-7 4.5C-3.5 1 3.5 -4.5 7 -4.5" stroke="#c74e1d" strokeWidth="2.2" strokeLinecap="round" transform="rotate(20)" />
      </g>
      <g transform="translate(78 48) rotate(35)">
        <ellipse rx="8" ry="5.2" stroke="#221410" strokeWidth="2" opacity="0.7" />
        <path d="M-5.6 3.6C-2.8 0.8 2.8 -3.6 5.6 -3.6" stroke="#221410" strokeWidth="2" strokeLinecap="round" opacity="0.7" transform="rotate(-35)" />
      </g>
      <g transform="translate(44 92) rotate(10)">
        <ellipse rx="7" ry="4.6" stroke="#c74e1d" strokeWidth="2" opacity="0.8" />
        <path d="M-4.9 3.2C-2.4 0.7 2.4 -3.2 4.9 -3.2" stroke="#c74e1d" strokeWidth="2" strokeLinecap="round" opacity="0.8" transform="rotate(-10)" />
      </g>
    </svg>
  )
}