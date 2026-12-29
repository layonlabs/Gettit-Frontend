import type { Metadata } from 'next';
import { LoginScreen } from '@/components/auth/login-screen';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';

export const metadata: Metadata = {
  title: `Shop login | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default function ShopLoginPage() {
  return <LoginScreen role={UserRole.SHOP} />;
}
