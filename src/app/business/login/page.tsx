import type { Metadata } from 'next';
import { LoginScreen } from '@/components/auth/login-screen';
import { UserRole } from '@/constants/auth.constants';
import { buildPrivateMetadata } from '@/lib/seo.utils';

export const metadata: Metadata = buildPrivateMetadata('Shop login');

export default function ShopLoginPage() {
  return <LoginScreen role={UserRole.SHOP} />;
}
