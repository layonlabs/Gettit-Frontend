'use client';

import { useState } from 'react';
import { OTP_LENGTH } from '@/constants/auth.constants';
import { NON_DIGIT_PATTERN } from '@/constants/patterns.constants';

interface OtpInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  errorId?: string;
  ref?: React.Ref<HTMLInputElement>;
}

function boxStyle(isActive: boolean, hasError: boolean, isFilled: boolean): string {
  if (isActive) return 'border-ring ring-2 ring-ring';
  if (hasError) return 'border-destructive ring-1 ring-destructive';
  return isFilled ? 'border-foreground' : 'border-input';
}

export function OtpInput({ id, value, onChange, errorId, ref }: OtpInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const activeBox = Math.min(value.length, OTP_LENGTH - 1);

  return (
    <div className="relative">
      <div aria-hidden="true" className="grid grid-cols-6 gap-2">
        {Array.from({ length: OTP_LENGTH }, (_, box) => {
          const isActive = isFocused && box === activeBox;
          return (
            <span
              key={box}
              className={`grid h-12 place-items-center rounded-md border bg-card text-xl font-semibold tabular-nums ${boxStyle(isActive, !!errorId, !!value[box])}`}
            >
              {value[box] ?? (isActive && <span className="h-5 w-0.5 bg-foreground motion-safe:animate-pulse" />)}
            </span>
          );
        })}
      </div>
      <input
        ref={ref}
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        value={value}
        aria-invalid={!!errorId}
        aria-describedby={errorId}
        onChange={(event) => onChange(event.target.value.replace(NON_DIGIT_PATTERN, '').slice(0, OTP_LENGTH))}
        onSelect={({ currentTarget }) => currentTarget.setSelectionRange(currentTarget.value.length, currentTarget.value.length)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="absolute inset-0 size-full cursor-text text-base opacity-0"
      />
    </div>
  );
}
