import type { Metadata } from 'next';
import { AppToaster } from '@/components/shared/app-toaster';
import { appConfig } from '@/config/app.config';
import { allowSearchEngineIndexing } from '@/config/env-mode';
import { envConfig } from '@/config/env.config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(envConfig.FRONTEND_URL),
  title: appConfig.name,
  description: appConfig.description,
  robots: { index: allowSearchEngineIndexing(), follow: allowSearchEngineIndexing() },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <AppToaster />
      </body>
    </html>
  );
}
