import { useState } from 'react';
import { shopsApi } from '@/lib/api/shops.api';
import { countFinishedSteps, DRAFT_STEPS } from '@/lib/shop-registration.utils';
import type { ShopDraft, ShopRegistration } from '@/types/shop.types';

export function useShopDraft(draft: ShopDraft | null, initialForm: ShopRegistration) {
  const [uuid, setUuid] = useState(draft?.uuid);
  const [saved, setSaved] = useState(() => DRAFT_STEPS.slice(0, countFinishedSteps(draft)).map(({ toBody }) => JSON.stringify(toBody(initialForm))));

  async function saveStep(index: number, form: ShopRegistration, currentUuid: string | undefined): Promise<string> {
    const { step, toBody } = DRAFT_STEPS[index];
    const body = toBody(form);
    const text = JSON.stringify(body);
    if (currentUuid && saved[index] === text) return currentUuid;

    let savedUuid = currentUuid;
    if (savedUuid) await shopsApi.saveStep(savedUuid, step, body);
    else savedUuid = (await shopsApi.start(DRAFT_STEPS[0].toBody(form))).shop.uuid;

    setUuid(savedUuid);
    setSaved((current) => {
      const next = [...current];
      next[index] = text;
      return next;
    });
    return savedUuid;
  }

  return { uuid, saveStep };
}
