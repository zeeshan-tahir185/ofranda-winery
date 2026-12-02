type Kind = "earth" | "cycles" | "terroir";

const Earth = () => (
  <svg className="picon picon--earth" viewBox="24 16 152 124" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="picon-leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#b8925c" />
        <stop offset="1" stopColor="#7d5a33" />
      </linearGradient>
    </defs>
    <g className="picon__line">
      <path pathLength={1} d="M28 98c24-3 48 2 72 0s50-3 72 1" />
    </g>
    <g className="picon__line picon__roots">
      <path pathLength={1} d="M100 98c0 12-1 24 1 38" />
      <path pathLength={1} d="M100 104c-8 8-18 12-32 14M84 112c-6 6-10 12-12 20" />
      <path pathLength={1} d="M101 106c9 7 20 10 34 11M118 114c6 5 9 11 10 19" />
      <path pathLength={1} d="M100 116c-5 7-11 11-20 14M101 120c5 6 11 10 19 12" />
    </g>
    <g className="picon__sprout">
      <path className="picon__line-solid" pathLength={1} d="M100 98c-1-20 0-40 1-60" />
      <path className="picon__leaf" d="M100 78c-26 2-42-10-48-30 22-4 44 8 48 30Z" />
      <path className="picon__leaf picon__leaf--b" d="M101 60c4-26 22-40 48-40-1 24-20 40-48 40Z" />
    </g>
  </svg>
);

const Cycles = () => (
  <svg className="picon picon--cycles" viewBox="24 26 192 68" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="picon-moon" cx="0.4" cy="0.38" r="0.7">
        <stop offset="0" stopColor="#e2c99c" />
        <stop offset="0.6" stopColor="#bf9862" />
        <stop offset="1" stopColor="#8d6a3e" />
      </radialGradient>
      <clipPath id="picon-disc">
        <circle cx="120" cy="60" r="30" />
      </clipPath>
      <mask id="picon-cres-l">
        <rect width="240" height="120" fill="#fff" />
        <circle cx="64" cy="56" r="23" fill="#000" />
      </mask>
      <mask id="picon-cres-r">
        <rect width="240" height="120" fill="#fff" />
        <circle cx="176" cy="56" r="23" fill="#000" />
      </mask>
    </defs>
    <circle className="picon__crescent picon__crescent--l" cx="52" cy="60" r="25" mask="url(#picon-cres-l)" />
    <g className="picon__full">
      <circle cx="120" cy="60" r="30" fill="url(#picon-moon)" />
      <circle cx="110" cy="52" r="5" className="picon__crater" />
      <circle cx="129" cy="68" r="7" className="picon__crater" />
      <circle cx="126" cy="47" r="3" className="picon__crater" />
      <circle cx="112" cy="72" r="3.5" className="picon__crater" />
      <g clipPath="url(#picon-disc)">
        <circle cy="60" r="31" className="picon__shadow">
          <animate attributeName="cx" values="52;84;52" dur="10s" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" repeatCount="indefinite" />
        </circle>
      </g>
      <circle cx="120" cy="60" r="30" className="picon__rim" />
    </g>
    <circle className="picon__crescent picon__crescent--r" cx="188" cy="60" r="25" mask="url(#picon-cres-r)" />
  </svg>
);

const Terroir = () => (
  <svg className="picon picon--terroir" viewBox="20 20 200 100" fill="none" aria-hidden="true">
    <defs>
      <clipPath id="picon-land">
        <rect x="20" y="0" width="200" height="120" />
      </clipPath>
      <linearGradient id="picon-fade" x1="0" x2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.18" stopColor="#fff" />
        <stop offset="0.82" stopColor="#fff" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id="picon-edge">
        <rect x="0" y="0" width="240" height="120" fill="url(#picon-fade)" />
      </mask>
    </defs>
    <g className="picon__sun">
      <circle cx="150" cy="40" r="15" className="picon__sun-disc" />
    </g>
    <g clipPath="url(#picon-land)" mask="url(#picon-edge)">
      <g className="picon__waves">
        <path className="picon__band" d="M-80 82c30-14 60-14 90-4s60 10 90 0 60-10 90 0 60 10 90 0 60-10 90 0V120H-80Z" />
        <path className="picon__wave" d="M-80 82c30-14 60-14 90-4s60 10 90 0 60-10 90 0 60 10 90 0 60-10 90 0" />
        <path className="picon__wave picon__wave--b" d="M-80 96c30-10 60-10 90-2s60 8 90 0 60-8 90 0 60 8 90 0 60-8 90 0" />
      </g>
    </g>
  </svg>
);

export default function PillarIcon({ kind }: { kind: Kind }) {
  return <span className="picon-wrap">{kind === "earth" ? <Earth /> : kind === "cycles" ? <Cycles /> : <Terroir />}</span>;
}
