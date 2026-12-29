import type { Metadata } from 'next';
import Link from 'next/link';
import { StatusPage } from '@/components/shared/status-page';
import { buttonStyle } from '@/components/ui/button';
import { getVisitor } from '@/lib/auth-guard';
import { getHome } from '@/lib/route-access.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';

export const metadata: Metadata = buildPrivateMetadata('Page not found');

export default async function NotFound() {
  const user = await getVisitor();

  return (
    <StatusPage title="We can't find this page" text="The link may be old, or the address may have a typing mistake.">
      <Link href={getHome(user)} className={buttonStyle()}>
        Go to the home page
      </Link>
    </StatusPage>
  );
}
