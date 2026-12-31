import { MONDAY_FIRST, WEEKDAYS } from '@/constants/shop.constants';
import type { DayTimes, ShopHours, ShopTimes, WeekDay, WeekDayTimes } from '@/types/shop.types';
import type { SelectOption } from '@/types/ui.types';

const MIDNIGHT = '00:00';
export const ALL_DAY = { opensAt: MIDNIGHT, closesAt: '24:00' };
export const USUAL_TIMES = { opensAt: '09:00', closesAt: '21:00' };
const DAY_MINUTES = 24 * 60;

export const HALF_HOURS = Array.from({ length: 48 }, (_, index) => `${String(Math.floor(index / 2)).padStart(2, '0')}:${index % 2 ? '30' : '00'}`);

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function showTime(time: string): string {
  if (time === MIDNIGHT || time === ALL_DAY.closesAt) return '12 midnight';
  if (time === '12:00') return '12 noon';
  const [hours, minutes] = time.split(':');
  return `${Number(hours) % 12 || 12}${minutes === '00' ? '' : `:${minutes}`} ${Number(hours) < 12 ? 'AM' : 'PM'}`;
}

export const OPENING_TIMES: SelectOption[] = HALF_HOURS.map((time) => ({ value: time, label: showTime(time) }));

export function showDays(days: number[]): string {
  return new Intl.ListFormat('en-GB').format(days.map((day) => WEEKDAYS[day]));
}

export function countOpenHours(opensAt: string, closesAt: string): number {
  return ((toMinutes(closesAt) - toMinutes(opensAt) + DAY_MINUTES) % DAY_MINUTES) / 60;
}

export function closingTimes(opensAt: string, closesAt: string): SelectOption[] {
  const start = HALF_HOURS.indexOf(opensAt);
  return [...HALF_HOURS.slice(start + 1), ...HALF_HOURS.slice(0, start + 1)]
    .filter((time) => time !== opensAt || time === closesAt)
    .map((time) => ({ value: time, label: showTime(time) }));
}

export function showHours({ opensAt, closesAt, closedDays }: ShopHours): string {
  return `Open ${showTimes({ opensAt, closesAt })}, ${closedDays.length ? `closed on ${showDays(closedDays)}` : 'every day'}.`;
}

export function isAllDay({ opensAt, closesAt }: ShopTimes): boolean {
  return opensAt === ALL_DAY.opensAt && closesAt === ALL_DAY.closesAt;
}

export function showTimes(hours: ShopTimes): string {
  return isAllDay(hours) ? '24 hours' : `${showTime(hours.opensAt)} to ${showTime(hours.closesAt)}`;
}

export const isSameTimes = (first: ShopTimes, second: ShopTimes) => first.opensAt === second.opensAt && first.closesAt === second.closesAt;

export function toDayTimes({ opensAt, closesAt }: Pick<WeekDay, 'opensAt' | 'closesAt'>, usual: ShopTimes): DayTimes {
  return opensAt && closesAt ? { isClosed: false, times: { opensAt, closesAt } } : { isClosed: true, times: usual };
}

export function getUsualTimes(week: WeekDay[]): ShopTimes {
  return getUsualHours(listWeek(week, USUAL_TIMES), USUAL_TIMES);
}

export function getUsualHours(days: WeekDayTimes[], { opensAt, closesAt }: ShopTimes): ShopHours {
  const open = days.filter(({ isClosed }) => !isClosed).map(({ times }) => times);
  const countSame = (times: ShopTimes) => open.filter((other) => isSameTimes(other, times)).length;
  const usual = open.reduce((most, times) => (countSame(times) > countSame(most) ? times : most), { opensAt, closesAt });
  return { ...usual, closedDays: days.filter(({ isClosed }) => isClosed).map(({ weekday }) => weekday).sort() };
}

export function listWeek(week: WeekDay[], usual = getUsualTimes(week)): WeekDayTimes[] {
  return [...week].sort((first, second) => MONDAY_FIRST.indexOf(first.weekday) - MONDAY_FIRST.indexOf(second.weekday)).map((day) => ({ weekday: day.weekday, ...toDayTimes(day, usual) }));
}

export function spreadHours({ opensAt, closesAt, closedDays }: ShopHours): WeekDayTimes[] {
  return MONDAY_FIRST.map((weekday) => ({ weekday, isClosed: closedDays.includes(weekday), times: { opensAt, closesAt } }));
}

export function toWeek(days: WeekDayTimes[]): WeekDay[] {
  return days.map(({ weekday, isClosed, times }) => ({ weekday, opensAt: isClosed ? null : times.opensAt, closesAt: isClosed ? null : times.closesAt }));
}

export function listOwnDays(days: WeekDayTimes[], usual: ShopTimes): WeekDayTimes[] {
  return days.filter(({ isClosed, times }) => !isClosed && !isSameTimes(times, usual));
}

export function showWeekTimes(week: WeekDay[]): string {
  const usual = getUsualTimes(week);
  const groups = Map.groupBy(listOwnDays(listWeek(week), usual), ({ times }) => showTimes(times));
  return [showTimes(usual), ...[...groups].map(([times, days]) => `${showDays(days.map(({ weekday }) => weekday))} ${times}`)].join('; ');
}

export function showClosedDays(week: WeekDay[]): string {
  return showDays(listWeek(week).filter(({ isClosed }) => isClosed).map(({ weekday }) => weekday));
}
