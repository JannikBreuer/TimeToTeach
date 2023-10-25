import { Dayjs } from 'dayjs';

import { CourseScheduleEntry } from './courseScheduleEntry';

export type CourseSchedule = {
  startDate: Dayjs;
  scheduleEntries: CourseScheduleEntry[];
};
