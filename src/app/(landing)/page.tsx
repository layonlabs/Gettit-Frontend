import { appConfig } from '@/config/app.config';
import { LANDING_PATHS } from '@/constants/paths.constants';
import { getVisitor } from '@/lib/auth-guard';
import { buildPageMetadata } from '@/lib/seo.utils';
import { ForShopsSection } from './_components/for-shops-section';
import { HeroSection } from './_components/hero-section';
import { HowItWorksSection } from './_components/how-it-works-section';

export const metadata = buildPageMetadata({ title: appConfig.name, description: appConfig.description, path: LANDING_PATHS.home });

export default async function LandingPage() {
  const user = await getVisitor();

  return (
    <>
      <HeroSection user={user} />
      <HowItWorksSection />
      <ForShopsSection />
    </>
  );
}
