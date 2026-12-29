import { WEEKDAYS } from '@/constants/shop.constants';

export interface ShopHours {
  opensAt: string;
  closesAt: string;
  closedDays: number[];
}

export interface IndiaTime {
  day: number;
  minutes: number;
}

const INDIA_OFFSET_MS = 330 * 60 * 1000;

export const HALF_HOURS = Array.from({ length: 48 }, (_, index) => `${String(Math.floor(index / 2)).padStart(2, '0')}:${index % 2 ? '30' : '00'}`);

export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function showTime(time: string): string {
  if (time === '00:00') return '12 midnight';
  if (time === '12:00') return '12 noon';
  const [hours, minutes] = time.split(':');
  return `${Number(hours) % 12 || 12}${minutes === '00' ? '' : `:${minutes}`} ${Number(hours) < 12 ? 'AM' : 'PM'}`;
}

export function showDays(days: number[]): string {
  return new Intl.ListFormat('en-GB').format(days.map((day) => WEEKDAYS[day]));
}

export function showHours({ opensAt, closesAt, closedDays }: ShopHours): string {
  const nextMorning = toMinutes(closesAt) < toMinutes(opensAt) ? ' the next day' : '';
  return `Open ${showTime(opensAt)} to ${showTime(closesAt)}${nextMorning}, ${closedDays.length ? `closed on ${showDays(closedDays)}` : 'every day'}.`;
}

export function getIndiaTime(): IndiaTime {
  const now = new Date(Date.now() + INDIA_OFFSET_MS);
  return { day: now.getUTCDay(), minutes: now.getUTCHours() * 60 + now.getUTCMinutes() };
}

export function isOpenAt({ opensAt, closesAt, closedDays }: ShopHours, { day, minutes }: IndiaTime): boolean {
  const opens = toMinutes(opensAt);
  const closes = toMinutes(closesAt);
  const isOpenDay = (weekday: number) => !closedDays.includes(weekday);
  if (closes > opens) return isOpenDay(day) && minutes >= opens && minutes < closes;
  return (isOpenDay(day) && minutes >= opens) || (isOpenDay((day + 6) % 7) && minutes < closes);
}
