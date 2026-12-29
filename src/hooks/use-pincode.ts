import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { PINCODE_PATTERN } from '@/constants/patterns.constants';
import { pincodesApi } from '@/lib/api/pincodes.api';
import type { AddressParts } from '@/types/address.types';

const NO_AREAS: string[] = [];

export function usePincode(pincode: string, onFound: (parts: Partial<AddressParts>) => void) {
  const [found, setFound] = useState({ pincode: '', areas: NO_AREAS });
  const typedPincode = useRef('');

  const fillIn = useEffectEvent((city: string | null, state: string | null) => {
    if (typedPincode.current !== pincode) return;
    typedPincode.current = '';
    onFound({ ...(city && { city }), ...(state && { state }) });
  });

  useEffect(() => {
    if (!PINCODE_PATTERN.test(pincode)) return;
    let isCurrent = true;
    pincodesApi.find(pincode).then(
      ({ city, state, areas }) => {
        if (!isCurrent) return;
        setFound({ pincode, areas });
        fillIn(city, state);
      },
      () => undefined,
    );
    return () => {
      isCurrent = false;
    };
  }, [pincode]);

  return {
    areas: found.pincode === pincode ? found.areas : NO_AREAS,
    markTyped: (typed: string) => {
      typedPincode.current = typed;
    },
  };
}
