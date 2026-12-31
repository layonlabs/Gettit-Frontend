import Image from 'next/image';

interface AvatarProps {
  name: string;
  photoUrl: string | null;
  className?: string;
}

export function Avatar({ name, photoUrl, className = 'size-7 text-sm' }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-avatar font-semibold text-avatar-foreground ${className}`}
    >
      {photoUrl ? <Image src={photoUrl} alt="" fill unoptimized className="object-cover" /> : name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
