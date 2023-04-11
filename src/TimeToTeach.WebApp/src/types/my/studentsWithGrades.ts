import { Grade } from './grade';
import { Student } from './student';

export type StudentWithClassNames = Student & {
  grades: Grade[];
};
