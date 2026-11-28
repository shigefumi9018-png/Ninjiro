/** Nijiros brand mark: a vermilion hanko (name seal) stamped with 虹, "rainbow". */
export function Hanko({ size = 48, uid = 'h', rough = 2.2 }: { size?: number; uid?: string; rough?: number }) {
  return (
    <svg className="hanko" width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <filter id={`rough-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={rough} />
        </filter>
      </defs>
      <g filter={`url(#rough-${uid})`}>
        <rect x="3" y="3" width="58" height="58" rx="9" fill="#e03c1f" />
        <rect x="7.5" y="7.5" width="49" height="49" rx="6" fill="none" stroke="#f5efe3" strokeWidth="2" />
        <text x="32" y="45.5" textAnchor="middle" className="hanko-char">
          虹
        </text>
      </g>
    </svg>
  );
}

export default function Logo({ onClick, uid = 'h' }: { onClick?: () => void; uid?: string }) {
  return (
    <a href="#top" className="logo" onClick={onClick} aria-label="Nijiros home" data-cursor="戻る Home">
      <Hanko uid={uid} />
      <span className="logo-text">
        <span className="logo-word">NIJIROS</span>
        <span className="logo-sub">虹 · AI · TOKYO</span>
      </span>
    </a>
  );
}
