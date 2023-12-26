import { Grade } from '../grade/grade';

import { Student } from './student';

export type StudentWithGrades = Student & {
  grades: Grade[];
};
