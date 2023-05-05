import { ClassGeneralInfo } from './classGeneralInfo';
import { GradeWeighting } from './gradeWeighting';

export type ClassDetail = ClassGeneralInfo & {
  createdAt: string;
  gradeWeightings: GradeWeighting[];
};
