export function Skeleton({ className }: { className: string }) {
  return <span aria-hidden="true" className={`block rounded-md bg-input/25 motion-safe:animate-pulse ${className}`} />;
}
