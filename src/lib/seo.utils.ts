import type { Metadata } from 'next';
import { appConfig } from '@/config/app.config';

interface PageSeo {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: appConfig.name, locale: 'en_IN', title, description, url: path },
    twitter: { card: 'summary_large_image', title, description },
  };
}
