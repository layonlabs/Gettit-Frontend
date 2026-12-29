'use client';

import { useKeyboardLift } from '@/hooks/use-keyboard-lift';

interface LoginLayoutProps {
  header: React.ReactNode;
  scene: React.ReactNode;
  children: React.ReactNode;
  isCard?: boolean;
}

export function LoginLayout({ header, scene, children, isCard = false }: LoginLayoutProps) {
  const { sheet, isRaised, onFocus, onBlur } = useKeyboardLift();

  return (
    <main
      data-raised={isRaised || undefined}
      className="group relative flex min-h-dvh flex-col overflow-clip bg-scene-sky lg:flex-row-reverse lg:bg-background"
    >
      <div className="absolute top-4 left-5 z-10 flex items-center gap-2 lg:top-8 lg:left-10">{header}</div>

      <div className="relative flex shrink-0 grow basis-[clamp(4rem,100dvh-32rem,11rem)] flex-col max-lg:pointer-coarse:group-data-raised:group-has-[input]:grow-0 lg:w-1/2 lg:basis-1/2 lg:overflow-hidden lg:bg-scene-sky">
        {scene}
      </div>

      <div
        ref={sheet}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`relative -mt-4 flex min-h-80 shrink-0 flex-col items-center rounded-t-2xl bg-background px-6 pt-10 pb-10 max-lg:pointer-coarse:group-data-raised:group-has-[input]:grow lg:mt-0 lg:basis-1/2 lg:justify-center lg:rounded-none lg:py-24 ${isCard ? 'lg:bg-canvas' : 'text-center'}`}
      >
        <div className={isCard ? 'w-full max-w-110 lg:rounded-md lg:bg-card lg:p-9 lg:text-card-foreground lg:shadow-sm' : 'w-full max-w-84'}>{children}</div>
      </div>
    </main>
  );
}
