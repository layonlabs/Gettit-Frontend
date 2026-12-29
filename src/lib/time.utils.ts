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

export const showDate = (time: string) => INDIA_DATE.format(new Date(time));

export const showDateTime = (time: string) => `${showDate(time)}, ${INDIA_CLOCK.format(new Date(time))}`;

export const hoursSince = (time: string) => Math.max(0, Date.now() - Date.parse(time)) / 3_600_000;

export function showTimeSince(time: string): string {
  const hours = hoursSince(time);
  const [amount, unit] = hours >= 24 ? [hours / 24, 'day'] : hours >= 1 ? [hours, 'hour'] : [hours * 60, 'minute'];
  const whole = Math.floor(amount);
  return whole === 0 ? 'Just now' : showCount(whole, unit);
}
