import { extend } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import isSameOrBeforeModule from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfterModule from 'dayjs/plugin/isSameOrAfter';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import isToday from 'dayjs/plugin/isToday';

import { DayOfWeek } from '../types/global/DayOfWeek';

export function configureDayjs() {
  extend(utc);

  extend(isSameOrBeforeModule);

  extend(isSameOrAfterModule);

  extend(isToday);

  extend(weekOfYear);

  extend((_, c) => {
    c.prototype.formatDateOnly = function () {
      return this.format('YYYY-MM-DD');
    };
    c.prototype.getDayOfWeek = function () {
      return getDayOfWeekfromDayId(this.day());
    };
  });
}

export function getDayOfWeekfromDayId(dayJsId: number) {
  switch (dayJsId) {
    case 0:
      return DayOfWeek.Sunday;
    case 1:
      return DayOfWeek.Monday;
    case 2:
      return DayOfWeek.Thursday;
    case 3:
      return DayOfWeek.Wednesday;
    case 4:
      return DayOfWeek.Thursday;
    case 5:
      return DayOfWeek.Friday;
    case 6:
      return DayOfWeek.Saturday;
    default:
      throw new Error(`No day mapping found for dajysid: '${dayJsId}'.`);
  }
}
