import { SPECIAL_DAYS_AHEAD, ShopStatus, WEEKDAYS } from '@/constants/shop.constants';
import { SHOP_STATUS_TEXT } from '@/data/shops.data';
import type { MyShop, ShopHours, ShopOpening, ShopTimes, SpecialDay } from '@/types/shop.types';
import type { SelectOption } from '@/types/ui.types';
import { showTime, showTimes } from './shop-hours.utils';
import { addDays, DAY_MS, showShortDate, toIndiaClock, toIndiaDate, weekdayOf } from './time.utils';

const showClock = (time: string) => showTime(toIndiaClock(Date.parse(time)));

export function listOtherDays({ today, workingDay }: ShopOpening): SelectOption[] {
  const days = Array.from({ length: SPECIAL_DAYS_AHEAD + 1 }, (_, index) => addDays(today, index));
  const names: Record<string, string> = { [today]: 'Today', [addDays(today, 1)]: 'Tomorrow' };
  return days.filter((day) => day !== workingDay).map((day) => ({ value: day, label: names[day] ? `${names[day]} (${showShortDate(day)})` : showShortDate(day) }));
}

export function getDayTimes(date: string, { opensAt, closesAt, closedDays }: ShopHours, specialDays: SpecialDay[]): { isSpecial: boolean; isClosed: boolean; times: ShopTimes } {
  const normal = { opensAt, closesAt };
  const special = specialDays.find((day) => day.date === date);
  if (!special) return { isSpecial: false, isClosed: closedDays.includes(weekdayOf(date)), times: normal };
  const isClosed = !special.opensAt || !special.closesAt;
  return { isSpecial: true, isClosed, times: { opensAt: special.opensAt ?? opensAt, closesAt: special.closesAt ?? closesAt } };
}

export function showSpecialDay({ date, opensAt, closesAt }: SpecialDay): string {
  return `${showShortDate(date)}: ${opensAt && closesAt ? showTimes({ opensAt, closesAt }) : 'closed'}`;
}

function showClosing(time: string): string {
  const closes = Date.parse(time);
  return closes - Date.now() <= DAY_MS ? showClock(time) : `${showClock(time)} on ${WEEKDAYS[weekdayOf(toIndiaDate(closes - 1))]}`;
}

function showOpening(time: string): string {
  const date = toIndiaDate(Date.parse(time));
  const today = toIndiaDate(Date.now());
  if (date === today) return `at ${showClock(time)}`;
  if (date === addDays(today, 1)) return `tomorrow at ${showClock(time)}`;
  return `on ${date > addDays(today, 6) ? showShortDate(date) : WEEKDAYS[weekdayOf(date)]} at ${showClock(time)}`;
}

export function describeOpening({ isOpen, isAccepting, opensAt, closesAt, isSpecial, today, specialDays }: ShopOpening): { title: string; text: string } {
  if (!isAccepting) return { title: 'Closed', text: 'You turned off orders. Turn them on when you are ready.' };
  const isClosedToday = specialDays.some((special) => special.date === today && !special.opensAt);
  if (!isOpen) return { title: isClosedToday ? 'Closed today' : 'Closed now', text: opensAt ? `Opens ${showOpening(opensAt)}` : '' };
  if (!closesAt) return { title: 'Open now', text: 'Open 24 hours' };
  return { title: 'Open now', text: `Until ${showClosing(closesAt)}${isSpecial ? ', only for today' : ''}` };
}

export function getShopLabel({ status, opening, hasPrices }: Partial<Pick<MyShop, 'opening' | 'hasPrices'>> & { status: ShopStatus }): { label: string; dot: string } {
  if (!opening || !hasPrices) return SHOP_STATUS_TEXT[status];
  return opening.isOpen ? { label: 'Open', dot: 'bg-success' } : { label: 'Closed', dot: 'bg-destructive' };
}
