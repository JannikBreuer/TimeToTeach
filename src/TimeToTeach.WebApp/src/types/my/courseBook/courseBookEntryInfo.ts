import { Dayjs } from 'dayjs';

export type CourseBookEntryInfo = {
  title: string;
  notes: string | undefined;
  date: Dayjs;
  hour: number;
  id: string;
};
