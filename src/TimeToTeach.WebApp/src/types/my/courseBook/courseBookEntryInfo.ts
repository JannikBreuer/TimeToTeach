import { Dayjs } from 'dayjs';

export type CourseBookEntryInfo = {
  title: string;
  notes: string | null;
  date: Dayjs;
  hour: number;
  id: string;
};
