import type { Metadata } from 'next';
import { LoginScreen } from '@/components/auth/login-screen';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';

export const metadata: Metadata = {
  title: `Admin login | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <LoginScreen role={UserRole.ADMIN} />;
}
