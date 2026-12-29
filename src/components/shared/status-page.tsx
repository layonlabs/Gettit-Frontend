import { PrintShopScene } from './print-shop-scene';
import { Logo } from './logo';

interface StatusPageProps {
  title: string;
  text: string;
  children: React.ReactNode;
}

export function StatusPage({ title, text, children }: StatusPageProps) {
  return (
    <main className="flex min-h-dvh flex-col bg-scene-sky">
      <div className="flex flex-1 flex-col items-center justify-center px-6 pt-10 pb-8 text-center">
        <Logo />
        <h1 className="mt-8 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-md text-balance">{text}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
      <div className="relative h-[42dvh] max-h-110 shrink-0">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-1/8 flex-col bg-scene-ground">
          <span className="h-[12%] bg-scene-curb" />
        </div>
        <PrintShopScene className="relative mx-auto block h-full w-full sm:aspect-4/3 sm:w-auto" />
      </div>
    </main>
  );
}
