import { ClassGeneralInfo } from './classGeneralInfo';
import { GradeWeight } from './gradeWeight';

export type ClassDetail = ClassGeneralInfo & {
  gradeWeights: GradeWeight[];
};
