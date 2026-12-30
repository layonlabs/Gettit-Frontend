import { REQUEST_FAILED_ERROR } from '@/constants/app.constants';

export const showNumber = (amount: number) => amount.toLocaleString('en-IN');

export const showCount = (amount: number, word: string) => `${amount} ${word}${amount === 1 ? '' : 's'}`;

export const failureMessage = (failure: unknown) => (failure instanceof Error ? failure.message : REQUEST_FAILED_ERROR);

export function joinFilled(parts: (string | null)[]): string {
  return parts
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(', ');
}
