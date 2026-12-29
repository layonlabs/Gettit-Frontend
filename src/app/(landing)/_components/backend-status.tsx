'use client';

import { useEffect, useState } from 'react';
import { healthApi } from '@/lib/api/health.api';

const MESSAGES = {
  checking: 'Checking the backend…',
  connected: 'Backend connected',
  unreachable: 'Backend not reachable',
};

export function BackendStatus() {
  const [status, setStatus] = useState<keyof typeof MESSAGES>('checking');

  useEffect(() => {
    healthApi
      .get()
      .then(() => setStatus('connected'))
      .catch(() => setStatus('unreachable'));
  }, []);

  return <p role="status" className="text-muted-foreground">{MESSAGES[status]}</p>;
}
