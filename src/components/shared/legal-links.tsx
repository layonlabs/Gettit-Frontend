import Link from 'next/link';
import { LEGAL_PATHS } from '@/constants/paths.constants';

interface LegalLinksProps {
  terms: string;
  isNewTab?: boolean;
}

export function LegalLinks({ terms, isNewTab }: LegalLinksProps) {
  const link = {
    prefetch: false,
    target: isNewTab ? '_blank' : undefined,
    className: 'text-foreground underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-ring',
  };

  return (
    <>
      <Link href={LEGAL_PATHS.terms} {...link}>
        {terms}
      </Link>{' '}
      and{' '}
      <Link href={LEGAL_PATHS.privacy} {...link}>
        Privacy Policy
      </Link>
    </>
  );
}
