import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { StatusPage } from '@/components/shared/status-page';
import { buttonStyle } from '@/components/ui/button';
import { appConfig } from '@/config/app.config';
import { NOT_LOGGED_IN_STATUS } from '@/constants/app.constants';
import { LANDING_PATHS, MAINTENANCE_PATH } from '@/constants/paths.constants';
import { authServerApi } from '@/lib/api/auth-server.api';
import { ApiClientError } from '@/lib/api/fetcher';
import { getHome } from '@/lib/route-access.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';

export const metadata: Metadata = buildPrivateMetadata('Maintenance');

async function findHome(): Promise<string | null> {
  const source = await headers();
  return authServerApi.me(source).then(
    ({ user }) => getHome(user),
    (failure) => (failure instanceof ApiClientError && failure.status === NOT_LOGGED_IN_STATUS ? LANDING_PATHS.home : null),
  );
}

export default async function MaintenancePage() {
  const home = await findHome();
  if (home) redirect(home);

  return (
    <StatusPage title="We'll be back soon" text={`${appConfig.name} is being updated. Your orders are safe. Please try again in a few minutes.`}>
      <a href={MAINTENANCE_PATH} className={buttonStyle()}>
        Try again
      </a>
    </StatusPage>
  );
}
