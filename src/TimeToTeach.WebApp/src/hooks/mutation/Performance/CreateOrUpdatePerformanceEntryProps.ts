import { Dayjs } from 'dayjs';

import { GradeType } from '../../../types/my/grade/gradeType';

export type CreateOrUpdatePerformanceEntryProps = {
  courseId: string;
  displayName: string;
  type: GradeType;
  createdAtFilterDate: Dayjs;
  performanceId: string | null;
};
