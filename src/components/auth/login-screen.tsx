import Link from 'next/link';
import { Logo } from '@/components/shared/logo';
import { UserRole } from '@/constants/auth.constants';
import { LANDING_PATHS } from '@/constants/paths.constants';
import type { OtpLoginRole } from '@/types/auth.types';
import { LoginForm } from './login-form';
import { LoginLayout } from './login-layout';
import { PrintShopScene } from './print-shop-scene';

const SCENE_TEXT = {
  [UserRole.CUSTOMER]: 'Upload a PDF. Collect it printed and bound.',
  [UserRole.SHOP]: 'New orders from people near your shop.',
};

export function LoginScreen({ role }: { role: OtpLoginRole }) {
  return (
    <LoginLayout
      header={
        <>
          <Link href={LANDING_PATHS.home} className="rounded-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
            <Logo />
          </Link>
          {role === UserRole.SHOP && <span className="text-muted-foreground">for shops</span>}
        </>
      }
      scene={
        <>
          <p className="hidden px-12 pt-16 text-center text-4xl leading-tight font-semibold tracking-tight text-balance lg:block">{SCENE_TEXT[role]}</p>
          <PrintShopScene className="absolute inset-x-0 top-14 h-[calc(100dvh-22.5rem)] w-full lg:top-auto lg:bottom-0 lg:h-auto" />
        </>
      }
    >
      <LoginForm role={role} />
    </LoginLayout>
  );
}
