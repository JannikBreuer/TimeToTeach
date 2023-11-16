import { GradeWeight } from '../grade/gradeWeight';

import { ClassGeneralInfo } from './classGeneralInfo';

export type ClassDetail = ClassGeneralInfo & {
  gradeWeights: GradeWeight[];
};
