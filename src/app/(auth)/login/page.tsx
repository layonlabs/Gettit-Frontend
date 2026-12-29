import type { Metadata } from 'next';
import { LoginScreen } from '@/components/auth/login-screen';
import { UserRole } from '@/constants/auth.constants';
import { buildPrivateMetadata } from '@/lib/seo.utils';

export const metadata: Metadata = buildPrivateMetadata('Log in');

export default function LoginPage() {
  return <LoginScreen role={UserRole.CUSTOMER} />;
}
