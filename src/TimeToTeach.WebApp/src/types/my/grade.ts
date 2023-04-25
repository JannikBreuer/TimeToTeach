import { GradeType } from './gradeType';

export type Grade = {
  id: string;
  gradeNumber: number;
  gradeWithSign: string;
  createdAt: string;
  relatedStudentId: string;
  type: GradeType;
  gradeFieldId: number;
};
