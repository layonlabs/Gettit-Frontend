import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { ToastId } from '@/constants/app.constants';
import { failureMessage } from '@/lib/common.utils';

export function useSaveTiming() {
  const router = useRouter();
  const [saving, setSaving] = useState<string | null>(null);

  async function save<T>(key: string, change: () => Promise<T>, onSaved: (result: T) => string) {
    if (saving) return;
    setSaving(key);
    try {
      toast.success(onSaved(await change()), { id: ToastId.OPENING });
      router.refresh();
    } catch (failure) {
      toast.error(failureMessage(failure), { id: ToastId.OPENING });
    } finally {
      setSaving(null);
    }
  }

  return { saving, save };
}
