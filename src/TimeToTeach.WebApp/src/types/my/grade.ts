import { GradeType } from './gradeType';

export type Grade = {
  id: string;
  gradePoints: number;
  createdAt: string;
  relatedStudentId: string;
  type: GradeType;
  gradeFieldId: number;
  comment: string;
};
