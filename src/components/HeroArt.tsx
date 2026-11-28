// Abstract hero illustration (code-drawn, no people): scattered "inquiry" bubbles
// orbiting a bright star, joined into a steady path. Replaceable via assets.heroArt.
const dots = [
  [62, 96], [118, 40], [420, 70], [460, 180], [36, 260], [88, 420], [300, 30],
  [470, 330], [230, 470], [400, 440], [160, 150], [350, 120], [30, 360], [255, 390],
];

export function HeroArt() {
  return (
    <svg viewBox="0 0 500 500" className="hero-art" role="img" aria-label="Hình minh họa trừu tượng: những điểm sáng rời rạc nối thành một chòm sao">
      <defs>
        <radialGradient id="ha-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F2B04B" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F2B04B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ha-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16293F" />
          <stop offset="1" stopColor="#0E1E30" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="500" height="500" rx="36" fill="url(#ha-bg)" />
      {/* orbits */}
      <g fill="none" stroke="#FFFFFF" strokeOpacity="0.08">
        <circle cx="250" cy="250" r="90" />
        <circle cx="250" cy="250" r="150" />
        <circle cx="250" cy="250" r="210" />
      </g>
      {/* background stars */}
      <g fill="#EEF2F6">
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.2 : 1.4} className="twinkle" style={{ animationDelay: `${(i * 0.37) % 3}s` }} />
        ))}
      </g>
      {/* path of the constellation */}
      <path d="M92 352 L170 300 L250 250 L338 214 L402 128" fill="none" stroke="#F2B04B" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round" className="dash-flow" />
      {[[92, 352], [170, 300], [338, 214], [402, 128]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="14" fill="#F2B04B" fillOpacity="0.14" />
          <circle cx={x} cy={y} r="5" fill="#F2B04B" />
        </g>
      ))}
      {/* central star */}
      <circle cx="250" cy="250" r="80" fill="url(#ha-glow)" />
      <path d="M250 196c2.6 26 13.9 37.4 40 40v.2c-26.1 2.6-37.4 13.9-40 40h-.2c-2.6-26.1-13.9-37.4-40-40V236c26.1-2.6 37.4-13.9 40-40z" fill="#F2B04B" transform="translate(0 14)" />
      {/* abstract message bubbles (no text) */}
      <g className="float-a">
        <rect x="52" y="150" width="104" height="44" rx="14" fill="#213650" />
        <path d="M66 194 l-6 12 18-12z" fill="#213650" />
        <rect x="66" y="164" width="58" height="6" rx="3" fill="#B4C0CF" fillOpacity="0.7" />
        <rect x="66" y="176" width="38" height="6" rx="3" fill="#B4C0CF" fillOpacity="0.45" />
      </g>
      <g className="float-b">
        <rect x="330" y="300" width="118" height="48" rx="14" fill="#213650" />
        <path d="M432 348 l8 12-20-12z" fill="#213650" />
        <rect x="346" y="316" width="70" height="6" rx="3" fill="#B4C0CF" fillOpacity="0.7" />
        <rect x="346" y="328" width="44" height="6" rx="3" fill="#B4C0CF" fillOpacity="0.45" />
      </g>
      <g className="float-c">
        <rect x="300" y="390" width="86" height="40" rx="12" fill="#F2B04B" />
        <path d="M318 410 l6 6 12-12" fill="none" stroke="#0E1E30" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="344" y="404" width="28" height="5" rx="2.5" fill="#0E1E30" fillOpacity="0.55" />
        <rect x="344" y="414" width="18" height="5" rx="2.5" fill="#0E1E30" fillOpacity="0.35" />
      </g>
      <style>{`
        .hero-art .twinkle { animation: tw 3.2s ease-in-out infinite; }
        .hero-art .dash-flow { animation: flow 2.4s linear infinite; }
        .hero-art .float-a { animation: fl 6s ease-in-out infinite; }
        .hero-art .float-b { animation: fl 7s ease-in-out infinite reverse; }
        .hero-art .float-c { animation: fl 5.5s ease-in-out 1s infinite; }
        @keyframes tw { 0%,100% { opacity: .25 } 50% { opacity: 1 } }
        @keyframes flow { to { stroke-dashoffset: -22 } }
        @keyframes fl { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
        @media (prefers-reduced-motion: reduce) { .hero-art * { animation: none !important; } }
      `}</style>
    </svg>
  );
}

// Abstract art for "No template solution": many identical tiles vs. one tailored shape.
export function NoTemplateArt() {
  const tiles = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) tiles.push([40 + c * 72, 40 + r * 72]);
  return (
    <svg viewBox="0 0 500 420" role="img" aria-label="Hình minh họa trừu tượng: nhiều ô giống nhau và một hình riêng biệt" style={{ width: "100%", height: "auto" }}>
      <rect width="500" height="420" rx="32" fill="#FBF4E8" />
      {tiles.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="52" height="52" rx="12" fill="none" stroke="#D9C7A8" strokeWidth="1.5" />
      ))}
      <rect x="184" y="112" width="196" height="196" rx="36" fill="#0E1E30" />
      <path d="M282 150c3.4 34.4 18.4 49.4 52.8 52.8v.3c-34.4 3.4-49.4 18.4-52.8 52.8h-.3c-3.4-34.4-18.4-49.4-52.8-52.8v-.3c34.4-3.4 49.4-18.4 52.8-52.8z" fill="#F2B04B" />
    </svg>
  );
}
