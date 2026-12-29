'use client';

import { StatusPage } from '@/components/shared/status-page';
import { Button, buttonStyle } from '@/components/ui/button';
import { LANDING_PATHS } from '@/constants/paths.constants';

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <StatusPage title="Something went wrong" text="This is a problem on our side, not yours. Please try again in a moment.">
      <Button onClick={() => retry()}>Try again</Button>
      <a href={LANDING_PATHS.home} className={buttonStyle('outline', 'bg-card')}>
        Go to the home page
      </a>
    </StatusPage>
  );
}
