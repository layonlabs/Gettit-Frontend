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

const MIDNIGHT = '00:00';
export const ALL_DAY = { opensAt: MIDNIGHT, closesAt: '24:00' };
const DAY_MINUTES = 24 * 60;
const INDIA_OFFSET_MS = 330 * 60 * 1000;

export const HALF_HOURS = Array.from({ length: 48 }, (_, index) => `${String(Math.floor(index / 2)).padStart(2, '0')}:${index % 2 ? '30' : '00'}`);

export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function showTime(time: string): string {
  if (time === MIDNIGHT || time === ALL_DAY.closesAt) return '12 midnight';
  if (time === '12:00') return '12 noon';
  const [hours, minutes] = time.split(':');
  return `${Number(hours) % 12 || 12}${minutes === '00' ? '' : `:${minutes}`} ${Number(hours) < 12 ? 'AM' : 'PM'}`;
}

export function showDays(days: number[]): string {
  return new Intl.ListFormat('en-GB').format(days.map((day) => WEEKDAYS[day]));
}

export function countOpenHours(opensAt: string, closesAt: string): number {
  return ((toMinutes(closesAt) - toMinutes(opensAt) + DAY_MINUTES) % DAY_MINUTES) / 60;
}

export function closingTimes(opensAt: string, closesAt: string): { value: string; label: string }[] {
  const start = HALF_HOURS.indexOf(opensAt);
  return [...HALF_HOURS.slice(start + 1), ...HALF_HOURS.slice(0, start + 1)]
    .filter((time) => time !== opensAt || time === closesAt)
    .map((time) => ({ value: time, label: showTime(time) }));
}

export function showHours({ opensAt, closesAt, closedDays }: ShopHours): string {
  return `Open ${showTimes({ opensAt, closesAt })}, ${closedDays.length ? `closed on ${showDays(closedDays)}` : 'every day'}.`;
}

export function isAllDay({ opensAt, closesAt }: Pick<ShopHours, 'opensAt' | 'closesAt'>): boolean {
  return opensAt === ALL_DAY.opensAt && closesAt === ALL_DAY.closesAt;
}

export function showTimes(hours: Pick<ShopHours, 'opensAt' | 'closesAt'>): string {
  return isAllDay(hours) ? '24 hours' : `${showTime(hours.opensAt)} to ${showTime(hours.closesAt)}`;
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
