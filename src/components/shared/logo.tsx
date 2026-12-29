import { appConfig } from '@/config/app.config';

export function Logo({ isIconOnly = false }: { isIconOnly?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight">
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path d="M10 7h8.5L23 11.5V25H10z" className="fill-primary-foreground" />
        <path d="M18.5 7v4.5H23z" className="fill-input" />
        <path d="M13 16h7M13 20h4.5" className="stroke-primary" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      {!isIconOnly && appConfig.name}
    </span>
  );
}
