import type { Metadata } from 'next';
import { LoginScreen } from '@/components/auth/login-screen';
import { UserRole } from '@/constants/auth.constants';
import { buildPrivateMetadata } from '@/lib/seo.utils';

export const metadata: Metadata = buildPrivateMetadata('Admin login');

export default function AdminLoginPage() {
  return <LoginScreen role={UserRole.ADMIN} />;
}
