import { Grade } from './grade';
import { Student } from './student';

export type StudentWithGrades = Student & {
  grades: Grade[];
};
