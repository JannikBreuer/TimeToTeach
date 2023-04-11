import { GradeType } from './gradeType';

export type Grade = {
  id?: string;
  gradeNumber?: number;
  createdAt?: string;
  relatedStudentId?: string;
  type: GradeType;
  gradeFieldId: string;
};
