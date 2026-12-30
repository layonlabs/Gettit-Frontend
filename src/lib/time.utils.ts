import { showCount } from './common.utils';

export function showWait(seconds: number): string {
  if (seconds < 60) return showCount(seconds, 'second');
  const minutes = Math.ceil(seconds / 60);
  if (minutes < 60) return showCount(minutes, 'minute');
  const hours = Math.ceil(minutes / 60);
  return showCount(hours, 'hour');
}

const INDIA_DATE = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

const INDIA_CLOCK = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });

export const DAY_MS = 24 * 60 * 60 * 1000;

const INDIA_OFFSET_MS = 330 * 60 * 1000;

const SHORT_DATE = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });

const inIndia = (time: number) => new Date(time + INDIA_OFFSET_MS).toISOString();

export const toIndiaDate = (time: number) => inIndia(time).slice(0, 10);

export const toIndiaClock = (time: number) => inIndia(time).slice(11, 16);

export const addDays = (date: string, days: number) => new Date(Date.parse(date) + days * DAY_MS).toISOString().slice(0, 10);

export const weekdayOf = (date: string) => new Date(date).getUTCDay();

export const showShortDate = (date: string) => SHORT_DATE.format(Date.parse(date));

export const showDate = (time: string) => INDIA_DATE.format(new Date(time));

export const showDateTime = (time: string) => `${showDate(time)}, ${INDIA_CLOCK.format(new Date(time))}`;

export const hoursSince = (time: string) => Math.max(0, Date.now() - Date.parse(time)) / 3_600_000;

export function showTimeSince(time: string): string {
  const hours = hoursSince(time);
  const [amount, unit] = hours >= 24 ? [hours / 24, 'day'] : hours >= 1 ? [hours, 'hour'] : [hours * 60, 'minute'];
  const whole = Math.floor(amount);
  return whole === 0 ? 'Just now' : showCount(whole, unit);
}
