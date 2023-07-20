import { Dayjs } from 'dayjs';

export function getWeekDays(date: Dayjs): Dayjs[] {
  const startOfWeek = date.startOf('week');
  const endOfWeek = date.endOf('week');
  const days: Dayjs[] = [];

  let currentDay = startOfWeek;

  while (currentDay.isSameOrBefore(endOfWeek, 'day')) {
    days.push(currentDay);
    currentDay = currentDay.add(1, 'day');
  }

  return days;
}
