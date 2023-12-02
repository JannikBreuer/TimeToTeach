import { Dayjs } from 'dayjs';

export type PlannedHomework = {
  homeworkId: string;
  title: string;
  date: Dayjs;
  hour: number;
};
