import { Dayjs } from 'dayjs';

export type ScheduleEvent = {
  title: string;
  id: string;
  day: Dayjs;
  hour: number;
};
