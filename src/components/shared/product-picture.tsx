import { Package } from 'lucide-react';

const line = (x: number, y: number, width: number) => <path key={y} d={`M${x} ${y}h${width}`} className="stroke-scene-rule" strokeWidth="4" strokeLinecap="round" />;

const PAPER = 'fill-scene-paper stroke-scene-rule';

const PICTURES: Record<string, React.ReactNode> = {
  Printing: (
    <>
      <g transform="rotate(-7 96 74)">
        <rect x="60" y="22" width="76" height="104" rx="3" className={PAPER} />
        <path d="M72 40h34" className="stroke-scene-ink" strokeWidth="6" strokeLinecap="round" />
        {line(72, 56, 52)}
        {line(72, 68, 48)}
        {line(72, 80, 52)}
        {line(72, 92, 40)}
        {line(72, 104, 50)}
      </g>
      <g transform="rotate(6 150 76)">
        <rect x="112" y="24" width="76" height="104" rx="3" className={PAPER} />
        <path d="M120 32h60v44h-60z" className="fill-scene-glass" />
        <circle cx="166" cy="45" r="7" className="fill-scene-accent" />
        <path d="M120 76l20-24 14 15 9-9 17 18z" className="fill-scene-book" />
        <path d="M124 90h30" className="stroke-scene-door" strokeWidth="6" strokeLinecap="round" />
        {line(124, 103, 50)}
        {line(124, 114, 42)}
      </g>
    </>
  ),
  Binding: (
    <>
      <rect x="82" y="22" width="92" height="108" rx="3" className={PAPER} />
      <rect x="76" y="18" width="92" height="108" rx="3" className="fill-scene-book" />
      <rect x="100" y="40" width="54" height="34" rx="2" className="fill-scene-paper" />
      <path d="M108 52h38" className="stroke-scene-ink" strokeWidth="5" strokeLinecap="round" />
      {line(108, 63, 24)}
      {[28, 39, 50, 61, 72, 83, 94, 105, 116].map((y) => (
        <path key={y} d={`M84 ${y}c-6-7-16-6-16 0s8 5 12 3`} className="fill-transparent stroke-foreground" strokeWidth="2.4" strokeLinecap="round" />
      ))}
    </>
  ),
  Lamination: (
    <>
      <rect x="52" y="24" width="136" height="98" rx="10" className="fill-scene-glass stroke-scene-rule" />
      <rect x="66" y="37" width="108" height="72" rx="5" className={PAPER} />
      <path d="M66 42a5 5 0 0 1 5-5h98a5 5 0 0 1 5 5v11H66z" className="fill-scene-ink" />
      <rect x="75" y="61" width="30" height="38" rx="2" className="fill-scene-sky" />
      <circle cx="90" cy="74" r="7" className="fill-scene-door" />
      <path d="M78 99a12 12 0 0 1 24 0z" className="fill-scene-accent" />
      <path d="M115 68h46" className="stroke-scene-ink" strokeWidth="5" strokeLinecap="round" />
      {line(115, 81, 36)}
      {line(115, 93, 44)}
      <path d="M128 24h22l-38 98H90z" className="fill-scene-paper opacity-45" />
    </>
  ),
};

interface ProductPictureProps {
  name: string;
  isOff?: boolean;
  className: string;
}

export function ProductPicture({ name, isOff = false, className }: ProductPictureProps) {
  const look = `transition-opacity motion-reduce:transition-none ${isOff ? 'opacity-45 grayscale' : ''} ${className}`;
  const picture = PICTURES[name];
  if (!picture) return <Package aria-hidden="true" strokeWidth={1.25} className={`text-muted-foreground ${look}`} />;

  return (
    <svg aria-hidden="true" viewBox="40 10 160 126" className={look}>
      {picture}
    </svg>
  );
}
