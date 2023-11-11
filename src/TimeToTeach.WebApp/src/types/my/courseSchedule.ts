import { Dayjs } from 'dayjs';

import { CourseScheduleDayEntry } from './courseScheduleDayEntry';

export type CourseSchedule = {
  startDate: Dayjs;
  scheduleEntries: CourseScheduleDayEntry[];
  isActive: boolean;
  isMultiWeek: boolean;
  id: string;
};
