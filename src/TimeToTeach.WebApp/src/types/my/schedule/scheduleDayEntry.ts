import { DayOfWeek } from '../../global/DayOfWeek';

export type CourseScheduleDayEntry = {
  hours: number[];
  cycle: number | null;
  dayOfWeek: DayOfWeek;
};
