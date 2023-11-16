import { Dayjs } from 'dayjs';

import { GradeType } from '../../../types/my/grade/gradeType';

export type CreateOrUpdateCourseGradeEntryProps = {
  courseId: string;
  displayName: string;
  type: GradeType;
  createdAtFilterDate: Dayjs;
  courseGradeEntryId: string | null;
};
