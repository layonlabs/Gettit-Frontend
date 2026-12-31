import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import toast from 'react-hot-toast';
import type { ToastId } from '@/constants/app.constants';
import { failureMessage } from '@/lib/common.utils';

export function useSave(id: ToastId) {
  const router = useRouter();
  const [saving, setSaving] = useState<string | null>(null);
  const [isRefreshing, startRefresh] = useTransition();

  async function save<T>(key: string, change: () => Promise<T>, onSaved: (result: T) => string): Promise<boolean> {
    if (saving) return false;
    setSaving(key);
    try {
      toast.success(onSaved(await change()), { id });
      startRefresh(() => router.refresh());
      return true;
    } catch (failure) {
      toast.error(failureMessage(failure), { id });
      return false;
    } finally {
      setSaving(null);
    }
  }

  return { saving, isRefreshing, save };
}
