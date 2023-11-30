import { Dayjs } from 'dayjs';

import { Homework } from '../homework/homework';

export type CourseBookEntry = {
  hour: number;
  date: Dayjs;
  title: string;
  notes: string;
  upcomingHomeworks: Homework[];
  // Homework, which were created in this schedule
  newHomeworks: Homework[];
};
