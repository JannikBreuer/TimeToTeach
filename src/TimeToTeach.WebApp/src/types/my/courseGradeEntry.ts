import { Dayjs } from 'dayjs';

import { Grade } from './grade';

export type CourseGradeEntry = {
  id: string;
  displayName: string;
  grades: Grade[];
  createAtFilterDate: Dayjs;
  createdAt: Dayjs;
};
