import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { ToastId } from '@/constants/app.constants';
import { shopsApi } from '@/lib/api/shops.api';
import { failureMessage } from '@/lib/common.utils';
import type { ShopProduct } from '@/types/shop-product.types';

export function useProductSwitch(shopUuid: string, { uuid, name, isAvailable }: Pick<ShopProduct, 'uuid' | 'name' | 'isAvailable'>) {
  const router = useRouter();
  const [isOn, setIsOn] = useState(isAvailable);
  const [isBusy, setIsBusy] = useState(false);

  async function onSwitch() {
    const next = !isOn;
    setIsOn(next);
    setIsBusy(true);
    try {
      await shopsApi.switchProduct(shopUuid, uuid, next);
      toast.success(next ? `${name} is on.` : `${name} is off. Your prices are kept.`, { id: ToastId.PRODUCT });
      router.refresh();
    } catch (failure) {
      setIsOn(!next);
      toast.error(failureMessage(failure), { id: ToastId.PRODUCT });
    } finally {
      setIsBusy(false);
    }
  }

  return { isOn, isBusy, onSwitch: () => void onSwitch() };
}
