import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const EXTRA_MS = 1000;

export function useRefreshAt(time: string | null) {
  const router = useRouter();

  useEffect(() => {
    if (!time) return;
    const timer = setTimeout(() => router.refresh(), Math.max(0, Date.parse(time) - Date.now()) + EXTRA_MS);
    return () => clearTimeout(timer);
  }, [router, time]);
}
