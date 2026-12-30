import { ShopStatus } from '@/constants/shop.constants';

const AWNING = Array.from({ length: 11 }, (_, stripe) => 50 + stripe * 20);
const WINDOW_ROWS = [74, 92, 110, 128];
const OUTLINE = `M50 30h220v32H50zM58 62v98h204V62M66 92h118v54H66zM204 160V92h40v68M50 62v14${'a10 10 0 0 0 20 0'.repeat(11)}V62`;

const SHUTTER = 54;
const SLATS = 7;

const OPEN_LOOKS = {
  open: { shutter: 6, sign: 'Open', signFill: 'fill-success', signText: 'fill-success-foreground' },
  closed: { shutter: SHUTTER, sign: 'Closed', signFill: 'fill-destructive', signText: 'fill-destructive-foreground' },
};

const LOOKS = {
  [ShopStatus.PENDING]: { shutter: SHUTTER, sign: 'Soon', signFill: 'fill-scene-ink', signText: 'fill-scene-paper' },
  [ShopStatus.REJECTED]: { shutter: SHUTTER, sign: 'Fix', signFill: 'fill-destructive', signText: 'fill-destructive-foreground' },
  [ShopStatus.APPROVED]: { shutter: 26, sign: 'Soon', signFill: 'fill-scene-ink', signText: 'fill-scene-paper' },
};

function getNameSize(name: string): string {
  if (name.length <= 14) return 'text-[17px]';
  return name.length <= 20 ? 'text-[14px]' : 'text-[12px]';
}

interface ShopFrontProps {
  name?: string;
  status: ShopStatus | null;
  isClose?: boolean;
  isOpen?: boolean;
  className?: string;
}

export function ShopFront({ name, status, isClose = false, isOpen, className }: ShopFrontProps) {
  const look = isOpen === undefined ? status && LOOKS[status] : OPEN_LOOKS[isOpen ? 'open' : 'closed'];

  return (
    <svg aria-hidden="true" viewBox={isClose ? '40 12 240 160' : '0 0 320 172'} preserveAspectRatio="xMidYMax meet" className={`bg-scene-sky ${className}`}>
      <path d="M-400 62H42v100h-442zM278 62h442v100H278z" className="fill-scene-far" />
      {WINDOW_ROWS.map((y) => (
        <path key={y} d={`M8 ${y}h9v9H8zM24 ${y}h9v9h-9zM286 ${y}h9v9h-9zM302 ${y}h9v9h-9z`} className="fill-scene-far-window" />
      ))}
      <path d="M-400 158H720v14H-400z" className="fill-scene-ground" />

      {look ? (
        <>
          <path d="M58 60h204v100H58z" className="fill-scene-wall" />
          <path d="M66 92h118v54H66z" className="fill-scene-glass" />
          <path d="M100 104h30v16h-30z" className="fill-scene-paper stroke-scene-rule" />
          <rect x="88" y="118" width="54" height="22" rx="4" className="fill-scene-ink" />
          <circle cx="134" cy="124" r="2.2" className="fill-scene-accent" />
          <path d="M98 130h34v14H98z" className="fill-scene-paper stroke-scene-rule" />
          <path d="M152 146v-24h6v24zM168 146v-26h6v26z" className="fill-scene-door" />
          <path d="M160 146v-20h6v20z" className="fill-scene-book" />

          <g className="origin-[0_92px] transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleY(${look.shutter / SHUTTER})` }}>
            <rect x="66" y="92" width="118" height={SHUTTER} className="fill-scene-shutter" />
            {Array.from({ length: SLATS }, (_, slat) => (
              <path key={slat} d={`M66 ${99 + slat * 7}h118`} className="stroke-scene-rule" />
            ))}
          </g>
          <path d="M66 92h118v54H66z" className="fill-transparent stroke-scene-ink" strokeWidth="2" />
          <path d="M62 146h126v6H62z" className="fill-scene-trim" />

          <path d="M204 92h40v68h-40z" className="fill-scene-door" />
          <path d="M209 98h30v34h-30z" className="fill-scene-glass" />
          <circle cx="210" cy="140" r="2" className="fill-scene-paper" />
          <rect x="207" y="106" width="34" height="15" rx="2" className={look.signFill} />
          <text x="224" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" className={look.signText}>
            {look.sign}
          </text>

          {AWNING.map((x, stripe) => (
            <path key={x} d={`M${x} 62h20v14a10 10 0 0 1-20 0z`} className={stripe % 2 ? 'fill-scene-paper' : 'fill-scene-accent'} />
          ))}
          <rect x="46" y="28" width="228" height="35" rx="2" className="fill-scene-ink" />
        </>
      ) : (
        <path d={OUTLINE} className="fill-transparent stroke-foreground opacity-50" strokeWidth="2" strokeDasharray="6 5" />
      )}

      {name && (
        <foreignObject x="54" y="28" width="212" height="35">
          <p className={`truncate text-center leading-8.75 font-bold ${look ? 'text-scene-sign-text' : 'text-foreground'} ${getNameSize(name)}`}>{name}</p>
        </foreignObject>
      )}
    </svg>
  );
}
