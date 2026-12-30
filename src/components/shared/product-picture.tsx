import Image from 'next/image';

const PAPER = 'fill-scene-paper stroke-scene-rule';

interface ProductPictureProps {
  imageUrl: string | null;
  isOff?: boolean;
  className?: string;
}

export function ProductPicture({ imageUrl, isOff = false, className = '' }: ProductPictureProps) {
  const fade = `transition-opacity motion-reduce:transition-none ${isOff ? 'opacity-45 grayscale' : ''}`;
  if (imageUrl) return <Image src={imageUrl} alt="" fill unoptimized className={`object-cover ${fade}`} />;

  return (
    <svg aria-hidden="true" viewBox="40 16 78 86" strokeWidth="2" className={`${fade} ${className}`}>
      <rect x="66" y="26" width="46" height="60" rx="4" transform="rotate(8 89 56)" className={PAPER} />
      <path d="M52 32a4 4 0 0 1 4-4h28l14 14v46a4 4 0 0 1-4 4H56a4 4 0 0 1-4-4z" className={PAPER} />
      <path d="M84 28v14h14" strokeLinejoin="round" className="fill-scene-shutter stroke-scene-rule" />
      <path d="M61 56h28M61 66h28M61 76h18" strokeWidth="3" strokeLinecap="round" className="stroke-scene-rule" />
    </svg>
  );
}
