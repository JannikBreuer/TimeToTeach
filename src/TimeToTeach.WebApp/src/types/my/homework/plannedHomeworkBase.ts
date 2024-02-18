import { Dayjs } from 'dayjs';

export type PlannedHomeworkBase = {
  homeworkId: string;
  title: string;
  plannedDate: Dayjs;
  plannedHour: number;
};
