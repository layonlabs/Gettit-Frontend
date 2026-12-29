import { notFound } from 'next/navigation';
import { BAD_REQUEST_STATUS, NOT_FOUND_STATUS } from '@/constants/app.constants';
import { ApiClientError } from './fetcher';

export async function orNotFound<T>(request: Promise<T>): Promise<T> {
  try {
    return await request;
  } catch (failure) {
    if (failure instanceof ApiClientError && [BAD_REQUEST_STATUS, NOT_FOUND_STATUS].includes(failure.status)) notFound();
    throw failure;
  }
}
