const AWNING = Array.from({ length: 10 }, (_, stripe) => 90 + stripe * 46);
const BOOKS = [
  [316, 40],
  [328, 52],
  [340, 44],
  [352, 56],
];
const RINGS = Array.from({ length: 7 }, (_, ring) => 352 + ring * 13);
const FAR_WINDOWS = [222, 262, 302, 342];

export function PrintShopScene({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 640 480" preserveAspectRatio="xMidYMax slice" className={className}>
      <path d="M0 190h84v230H0zM556 150h84v270h-84z" className="fill-scene-far" />
      {FAR_WINDOWS.map((y) => (
        <path key={y} d={`M14 ${y}h20v20H14zM48 ${y}h20v20H48zM574 ${y - 34}h18v20h-18zM606 ${y - 34}h18v20h-18z`} className="fill-scene-far-window" />
      ))}

      <path d="M320 122c-22-28-36-42-36-62a36 36 0 0 1 72 0c0 20-14 34-36 62Z" className="fill-scene-accent" />
      <path d="M307 44h17l9 9v24h-26z" className="fill-scene-paper" />
      <path d="M313 62h14M313 69h9" className="stroke-scene-ink" strokeWidth="2.5" strokeLinecap="round" />

      <path d="M106 134h428v286H106z" className="fill-scene-wall" />
      <path d="M96 128h448v52H96z" className="fill-scene-ink" />
      <text x="320" y="163" textAnchor="middle" fontSize="25" fontWeight="650" letterSpacing="1" className="fill-scene-sign-text">
        Print and binding
      </text>

      <path d="M134 246h246v122H134z" className="fill-scene-glass stroke-scene-ink" strokeWidth="2" />
      <path d="M206 262h72v42h-72z" className="fill-scene-paper stroke-scene-rule" strokeWidth="2" />
      <path d="M216 274h52M216 283h52M216 292h34" className="stroke-scene-rule" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="182" y="300" width="120" height="50" rx="7" className="fill-scene-ink" />
      <circle cx="286" cy="313" r="4" className="fill-scene-accent" />
      <path d="M200 328h84v30h-84z" className="fill-scene-paper stroke-scene-rule" strokeWidth="2" />
      <path d="M210 338h64M210 347h44" className="stroke-scene-rule" strokeWidth="2.5" strokeLinecap="round" />
      {BOOKS.map(([x, height], book) => (
        <rect key={x} x={x} y={366 - height!} width="10" height={height} rx="1.5" className={book % 2 ? 'fill-scene-book' : 'fill-scene-door'} />
      ))}
      <path d="M124 368h266v52H124z" className="fill-scene-counter" />
      <path d="M124 368h266v8H124z" className="fill-scene-trim" />

      <path d="M412 246h94v174h-94z" className="fill-scene-door" />
      <path d="M424 258h70v96h-70z" className="fill-scene-glass" />
      <rect x="436" y="286" width="46" height="24" rx="4" className="fill-scene-ink" />
      <text x="459" y="303" textAnchor="middle" fontSize="13" fontWeight="650" className="fill-scene-paper">
        Open
      </text>
      <path d="M426 372v20" className="stroke-scene-paper" strokeWidth="4" strokeLinecap="round" />

      {AWNING.map((x, stripe) => (
        <path
          key={x}
          d={`M${x} 180h46v32a23 15 0 0 1-46 0z`}
          className={`stroke-scene-accent ${stripe % 2 ? 'fill-scene-paper' : 'fill-scene-accent'}`}
          strokeWidth="2"
        />
      ))}

      <path d="M0 420h640v60H0z" className="fill-scene-ground" />
      <path d="M0 420h640v7H0z" className="fill-scene-curb" />

      <path d="M22 446h132l12-9H34z" className="fill-scene-paper stroke-scene-ink" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 455h132l12-9H34z" className="fill-scene-paper stroke-scene-ink" strokeWidth="2" strokeLinejoin="round" />
      <rect x="48" y="340" width="86" height="104" rx="4" className="fill-scene-paper stroke-scene-ink" strokeWidth="3" />
      <path d="M66 366h50M66 378h32M66 426h26" className="stroke-scene-ink" strokeWidth="5" strokeLinecap="round" />
      {RINGS.map((y) => (
        <path key={y} d={`M42 ${y}h12`} className="stroke-scene-ink" strokeWidth="4" strokeLinecap="round" />
      ))}

      <rect x="506" y="362" width="54" height="48" rx="5" className="fill-scene-paper stroke-scene-ink" strokeWidth="3" />
      <path d="M523 374h14l7 7v18h-21z" className="fill-none stroke-scene-ink" strokeWidth="2.5" strokeLinejoin="round" />
      <path
        d="M504 414h66l14-4 8-44h-12v-7h20l12 56c8 3 12 10 12 18h-24a18 18 0 0 0-34 8h-28a19 19 0 0 0-37-8c-3-10-3-16 3-19Z"
        className="fill-scene-accent"
      />
      {[519, 598].map((x) => (
        <g key={x}>
          <circle cx={x} cy="442" r="15" className="fill-scene-ink" />
          <circle cx={x} cy="442" r="6" className="fill-scene-paper" />
        </g>
      ))}
    </svg>
  );
}
