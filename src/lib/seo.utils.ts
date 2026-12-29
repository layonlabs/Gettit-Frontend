import type { Metadata } from 'next';
import { appConfig } from '@/config/app.config';
import type { PageSeo } from '@/types/ui.types';

export const buildPrivateMetadata = (title: string): Metadata => ({
  title: `${title} | ${appConfig.name}`,
  robots: { index: false, follow: false },
});

export function buildPageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: appConfig.name, locale: 'en_IN', title, description, url: path },
    twitter: { card: 'summary_large_image', title, description },
  };
}
