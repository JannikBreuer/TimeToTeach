import { DayOfWeek } from '../global/DayOfWeek';

export type CourseScheduleEntry = {
  hour: number;
  cycle: number;
  dayOfWeek: DayOfWeek;
};
