import Link from 'next/link';
import { Logo } from '@/components/shared/logo';
import { UserRole } from '@/constants/auth.constants';
import { LANDING_PATHS } from '@/constants/paths.constants';
import { AREA_LABELS, LOGIN_SCENE_TEXT } from '@/data/auth.data';
import { AdminLoginForm } from './admin-login-form';
import { LoginForm } from './login-form';
import { LoginLayout } from './login-layout';
import { PrintShopScene } from '@/components/shared/print-shop-scene';

export function LoginScreen({ role }: { role: UserRole }) {
  return (
    <LoginLayout
      isCard={role === UserRole.ADMIN}
      header={
        <>
          <Link href={LANDING_PATHS.home} className="flex rounded-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
            <Logo />
          </Link>
          <span className="text-muted-foreground">{AREA_LABELS[role]}</span>
        </>
      }
      scene={
        <>
          <p className="hidden px-12 pt-16 text-center text-4xl leading-tight font-semibold tracking-tight text-balance lg:block">{LOGIN_SCENE_TEXT[role]}</p>
          <PrintShopScene className="absolute inset-x-0 top-14 h-[calc(100dvh-22.5rem)] w-full lg:top-auto lg:bottom-0 lg:h-auto" />
        </>
      }
    >
      {role === UserRole.ADMIN ? <AdminLoginForm /> : <LoginForm role={role} />}
    </LoginLayout>
  );
}
